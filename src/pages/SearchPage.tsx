import React, { useState, useEffect } from 'react';
import { Search, TrendingUp, Users, Newspaper, ArrowLeft, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ROUTE_PATHS } from '@/lib/index';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { FollowManager, User as UserType } from '@/lib/followSystem';

interface TrendingHashtag {
  id: string;
  hashtag: string;
  posts: number;
  trend: 'up' | 'down' | 'stable';
  category: string;
}

interface NewsPost {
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
  hashtags: string[];
  isNews: boolean;
}

interface SearchUser {
  id: string;
  name: string;
  username: string;
  avatar: string;
  bio: string;
  followers: number;
  isVerified: boolean;
  isFollowing: boolean;
}

type SearchTab = 'trending' | 'news' | 'people';

// Avatar component for users without profile pics
const UserAvatar: React.FC<{ 
  name: string; 
  avatar?: string; 
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
}> = ({ name, avatar, size = 'md', className, onClick }) => {
  const sizeClasses = {
    sm: 'w-10 h-10 text-sm',
    md: 'w-12 h-12 text-sm',
    lg: 'w-16 h-16 text-lg'
  };

  const getInitials = (fullName: string) => {
    return fullName
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getAvatarColor = (name: string) => {
    const colors = [
      'bg-red-500',
      'bg-blue-500',
      'bg-green-500',
      'bg-yellow-500',
      'bg-purple-500',
      'bg-pink-500',
      'bg-indigo-500',
      'bg-teal-500',
      'bg-orange-500',
      'bg-cyan-500'
    ];
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
  };

  if (avatar && avatar !== '/api/placeholder/40/40') {
    return (
      <img
        src={avatar}
        alt={name}
        className={cn(sizeClasses[size], 'rounded-full flex-shrink-0', className)}
        onClick={onClick}
      />
    );
  }

  return (
    <div
      className={cn(
        sizeClasses[size],
        'rounded-full flex-shrink-0 flex items-center justify-center text-white font-semibold cursor-pointer hover:scale-105 transition-transform',
        getAvatarColor(name),
        className
      )}
      onClick={onClick}
    >
      {getInitials(name)}
    </div>
  );
};

const SearchPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchUser[]>([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [suggestedUsers, setSuggestedUsers] = useState<UserType[]>([]);
  const [activeTab, setActiveTab] = useState<SearchTab>('trending');
  const [forceUpdate, setForceUpdate] = useState(0);

  // Tab configuration
  const tabs = [
    { id: 'trending', label: 'Trending', icon: TrendingUp },
    { id: 'news', label: 'News', icon: Newspaper },
    { id: 'people', label: 'Who to follow', icon: Users },
  ];

  // Mock trending hashtags data
  const trendingHashtags: TrendingHashtag[] = [
    { id: '1', hashtag: '#AIRevolution', posts: 125000, trend: 'up', category: 'Technology' },
    { id: '2', hashtag: '#ClimateChange', posts: 89000, trend: 'up', category: 'Environment' },
    { id: '3', hashtag: '#SpaceX', posts: 67000, trend: 'stable', category: 'Science' },
    { id: '4', hashtag: '#Cryptocurrency', posts: 152000, trend: 'down', category: 'Finance' },
    { id: '5', hashtag: '#RemoteWork', posts: 43000, trend: 'up', category: 'Business' },
    { id: '6', hashtag: '#MachineLearning', posts: 98000, trend: 'up', category: 'Technology' },
    { id: '7', hashtag: '#QuantumComputing', posts: 56000, trend: 'up', category: 'Technology' },
    { id: '8', hashtag: '#Sustainability', posts: 78000, trend: 'up', category: 'Environment' },
    { id: '9', hashtag: '#Blockchain', posts: 134000, trend: 'stable', category: 'Technology' },
    { id: '10', hashtag: '#Innovation', posts: 91000, trend: 'up', category: 'Business' },
  ];

  // Mock news posts data
  const newsPosts: NewsPost[] = [
    {
      id: '1',
      author: { name: 'TechNews Daily', username: 'technews', avatar: '', isVerified: true },
      content: 'BREAKING: New AI breakthrough in medical diagnosis shows 95% accuracy in early cancer detection. This could revolutionize healthcare worldwide. #AIRevolution #Healthcare #MedicalBreakthrough',
      timestamp: '2h',
      likes: 2340,
      reposts: 890,
      replies: 156,
      hashtags: ['#AIRevolution', '#Healthcare', '#MedicalBreakthrough'],
      isNews: true
    },
    {
      id: '2',
      author: { name: 'Climate Report', username: 'climatereport', avatar: '', isVerified: true },
      content: 'UPDATE: Global climate summit reaches historic agreement on carbon reduction targets. 195 countries commit to net-zero emissions by 2050. #ClimateChange #Environment #NetZero',
      timestamp: '4h',
      likes: 4560,
      reposts: 1230,
      replies: 234,
      hashtags: ['#ClimateChange', '#Environment', '#NetZero'],
      isNews: true
    },
    {
      id: '3',
      author: { name: 'Space Daily', username: 'spacedaily', avatar: '', isVerified: true },
      content: 'LIVE: SpaceX successfully launches new satellite constellation for global internet coverage. 60 satellites deployed in perfect formation. #SpaceX #Satellites #Internet',
      timestamp: '6h',
      likes: 3210,
      reposts: 567,
      replies: 89,
      hashtags: ['#SpaceX', '#Satellites', '#Internet'],
      isNews: true
    },
    {
      id: '4',
      author: { name: 'Business Wire', username: 'businesswire', avatar: '', isVerified: true },
      content: 'ANNOUNCEMENT: Major tech companies announce permanent remote work policies affecting 2M+ employees globally. The future of work is here. #RemoteWork #FutureOfWork #Technology',
      timestamp: '8h',
      likes: 1890,
      reposts: 445,
      replies: 123,
      hashtags: ['#RemoteWork', '#FutureOfWork', '#Technology'],
      isNews: true
    },
    {
      id: '5',
      author: { name: 'AI Weekly', username: 'aiweekly', avatar: '', isVerified: true },
      content: 'EXCLUSIVE: OpenAI releases new language model with 10x better reasoning capabilities. Early tests show remarkable improvements in complex problem solving. #MachineLearning #OpenAI #AI',
      timestamp: '1h',
      likes: 5670,
      reposts: 1890,
      replies: 345,
      hashtags: ['#MachineLearning', '#OpenAI', '#AI'],
      isNews: true
    },
  ];

  // Mock users database for search - removed placeholder avatars
  const allUsers: SearchUser[] = [
    { id: '1', name: 'Alex Rodriguez', username: 'alexr_dev', avatar: '', bio: 'Full Stack Developer', followers: 8200, isVerified: false, isFollowing: false },
    { id: '2', name: 'Alexandra Chen', username: 'alex_ai', avatar: '', bio: 'AI Researcher at MIT', followers: 15400, isVerified: true, isFollowing: false },
    { id: '3', name: 'Alexander Kim', username: 'alexkim_crypto', avatar: '', bio: 'Blockchain Expert', followers: 12800, isVerified: false, isFollowing: true },
    { id: '4', name: 'Dr. Sarah Chen', username: 'sarahchen_ai', avatar: '', bio: 'AI Researcher', followers: 22100, isVerified: true, isFollowing: false },
    { id: '5', name: 'Emma Thompson', username: 'emmathompson', avatar: '', bio: 'Climate Scientist', followers: 18900, isVerified: true, isFollowing: false },
    { id: '6', name: 'Michael Park', username: 'mikepark_ml', avatar: '', bio: 'Machine Learning Engineer', followers: 11200, isVerified: false, isFollowing: false },
    { id: '7', name: 'Lisa Wang', username: 'lisawang_design', avatar: '', bio: 'UX Designer', followers: 9600, isVerified: false, isFollowing: false },
    { id: '8', name: 'David Johnson', username: 'davidj_tech', avatar: '', bio: 'Tech Entrepreneur', followers: 25600, isVerified: true, isFollowing: false },
    { id: '9', name: 'Alice Cooper', username: 'alicecooper_dev', avatar: '', bio: 'Software Engineer', followers: 7800, isVerified: false, isFollowing: false },
    { id: '10', name: 'Robert Smith', username: 'robsmith_ai', avatar: '', bio: 'AI Product Manager', followers: 14300, isVerified: false, isFollowing: false },
  ];

  // Initialize suggested users for right sidebar
  useEffect(() => {
    setSuggestedUsers(FollowManager.getSuggestedUsers(10));
  }, [forceUpdate]);

  // Real-time search functionality
  useEffect(() => {
    if (searchQuery.length > 0) {
      const filtered = allUsers.filter(user => 
        user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.username.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSearchResults(filtered);
      setShowSearchResults(true);
    } else {
      setSearchResults([]);
      setShowSearchResults(false);
    }
  }, [searchQuery]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`${ROUTE_PATHS.SEARCH_RESULTS}?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleUserSelect = (user: SearchUser) => {
    navigate(`/profile/${user.username}`);
    setSearchQuery('');
    setShowSearchResults(false);
  };

  const handleFollow = (userId: string) => {
    FollowManager.follow(userId);
    setSuggestedUsers(FollowManager.getSuggestedUsers(10));
    setForceUpdate(prev => prev + 1);
  };

  const handleUserClick = (user: UserType) => {
    navigate(`/profile/${user.username}`);
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-green-500" />;
      case 'down':
        return <TrendingUp className="w-4 h-4 text-red-500 rotate-180" />;
      default:
        return <TrendingUp className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const getRelativeTime = (timestamp: string) => {
    return timestamp;
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'trending':
        return (
          <div className="space-y-1">
            {trendingHashtags.map((hashtag, index) => (
              <button
                key={hashtag.id}
                onClick={() => navigate(`${ROUTE_PATHS.SEARCH_RESULTS}?q=${encodeURIComponent(hashtag.hashtag)}`)}
                className="w-full p-4 hover:bg-muted/50 rounded-lg transition-colors text-left"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm text-muted-foreground">{index + 1} · Trending in {hashtag.category}</span>
                      {getTrendIcon(hashtag.trend)}
                    </div>
                    <h3 className="font-bold text-lg">{hashtag.hashtag}</h3>
                    <p className="text-sm text-muted-foreground">{hashtag.posts.toLocaleString()} posts</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        );

      case 'news':
        return (
          <div className="space-y-4">
            {newsPosts.map((post) => (
              <div
                key={post.id}
                className="p-4 hover:bg-muted/50 rounded-lg transition-colors border-b border-border/50 last:border-b-0"
              >
                <div className="flex items-start gap-3">
                  <UserAvatar 
                    name={post.author.name}
                    avatar={post.author.avatar}
                    size="md"
                    onClick={() => navigate(`/profile/${post.author.username}`)}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-semibold text-sm">{post.author.name}</span>
                      {post.author.isVerified && (
                        <div className="w-4 h-4 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-white text-xs">✓</span>
                        </div>
                      )}
                      <span className="text-muted-foreground text-sm">@{post.author.username}</span>
                      <span className="text-muted-foreground text-sm">·</span>
                      <span className="text-muted-foreground text-sm">{getRelativeTime(post.timestamp)}</span>
                    </div>
                    <p className="text-sm mb-3 leading-relaxed">{post.content}</p>
                    <div className="flex items-center gap-6 text-sm text-muted-foreground">
                      <span className="hover:text-primary cursor-pointer">{post.replies} replies</span>
                      <span className="hover:text-primary cursor-pointer">{post.reposts} reposts</span>
                      <span className="hover:text-primary cursor-pointer">{post.likes} likes</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        );

      case 'people':
        return (
          <div className="space-y-3">
            {allUsers.slice(0, 8).map((user) => (
              <div key={user.id} className="p-4 hover:bg-muted/50 rounded-lg transition-colors">
                <div className="flex items-start gap-3">
                  <UserAvatar 
                    name={user.name}
                    avatar={user.avatar}
                    size="md"
                    onClick={() => navigate(`/profile/${user.username}`)}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-1">
                        <span 
                          className="font-semibold text-sm cursor-pointer hover:underline"
                          onClick={() => navigate(`/profile/${user.username}`)}
                        >
                          {user.name}
                        </span>
                        {user.isVerified && (
                          <div className="w-4 h-4 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-xs">✓</span>
                          </div>
                        )}
                      </div>
                      <Button 
                        variant={user.isFollowing ? "outline" : "default"}
                        size="sm"
                        className="rounded-full text-xs h-8 px-4"
                        onClick={(e) => {
                          e.stopPropagation();
                          // Toggle follow status
                        }}
                      >
                        {user.isFollowing ? 'Following' : 'Follow'}
                      </Button>
                    </div>
                    <p 
                      className="text-sm text-muted-foreground cursor-pointer hover:underline mb-1"
                      onClick={() => navigate(`/profile/${user.username}`)}
                    >
                      @{user.username}
                    </p>
                    <p className="text-xs text-muted-foreground mb-2 line-clamp-2">{user.bio}</p>
                    <p className="text-xs text-muted-foreground">{user.followers.toLocaleString()} followers</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        );

      default:
        return null;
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
          <h1 className="text-xl font-semibold">Search</h1>
        </div>
      </div>

      <div className="flex max-w-7xl mx-auto">
        {/* Main Content */}
        <div className="flex-1 lg:max-w-2xl lg:border-r lg:border-border">
          <div className="p-4 space-y-6">
            {/* Search Bar with Real-time Results */}
            <div className="relative">
              <form onSubmit={handleSearch}>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search for people, topics, or AI tools..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-muted rounded-full border-0 focus:ring-2 focus:ring-primary focus:outline-none"
                  />
                </div>
              </form>

              {/* Real-time Search Results */}
              {showSearchResults && searchResults.length > 0 && (
                <div className="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm" onClick={() => setShowSearchResults(false)}>
                  <div 
                    className="absolute right-0 top-0 h-full w-80 bg-card border-l shadow-2xl transform transition-transform duration-300 ease-out"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="p-4 border-b flex items-center justify-between">
                      <h3 className="font-semibold">Search results for "{searchQuery}"</h3>
                      <button
                        onClick={() => setShowSearchResults(false)}
                        className="p-1 hover:bg-muted rounded-full transition-colors"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="p-4 space-y-3 max-h-[calc(100vh-80px)] overflow-y-auto">
                      {searchResults.map((user) => (
                        <button
                          key={user.id}
                          onClick={() => handleUserSelect(user)}
                          className="w-full p-3 hover:bg-muted rounded-lg transition-colors text-left flex items-center gap-3"
                        >
                          <UserAvatar 
                            name={user.name}
                            avatar={user.avatar}
                            size="md"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1">
                              <span className="font-medium truncate">{user.name}</span>
                              {user.isVerified && (
                                <div className="w-4 h-4 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                                  <span className="text-white text-xs">✓</span>
                                </div>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground truncate">@{user.username}</p>
                            <p className="text-xs text-muted-foreground truncate">{user.bio}</p>
                            <p className="text-xs text-muted-foreground">{user.followers.toLocaleString()} followers</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* X.com Style Tab Navigation */}
            <div className="border-b border-border">
              <div className="flex overflow-x-auto scrollbar-hide">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as SearchTab)}
                      className={cn(
                        "flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors relative whitespace-nowrap",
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

            {/* Tab Content */}
            <div className="min-h-[400px]">
              {renderTabContent()}
            </div>
          </div>
        </div>

        {/* Right Sidebar - Platform Options */}
        <div className="w-80 p-4 space-y-4 hidden lg:block">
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

          {/* Who to Follow - Fixed Layout with UserAvatar */}
          <div className="bg-card rounded-2xl border border-border p-4">
            <h3 className="text-xl font-bold mb-4">Who to follow</h3>
            <div className="space-y-4">
              {suggestedUsers.slice(0, 3).map((user) => (
                <div key={user.id} className="flex items-center gap-3">
                  <UserAvatar 
                    name={user.name}
                    size="sm"
                    onClick={() => handleUserClick(user)}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <div 
                        className="cursor-pointer flex-1 min-w-0" 
                        onClick={() => handleUserClick(user)}
                      >
                        <div className="flex items-center gap-1 mb-1">
                          <p className="font-semibold hover:underline text-sm truncate">{user.name}</p>
                          {user.verified && (
                            <div className="w-4 h-4 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                              <span className="text-primary-foreground text-xs">✓</span>
                            </div>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground hover:underline truncate">@{user.username}</p>
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="rounded-full hover:bg-primary hover:text-primary-foreground transition-colors text-xs h-8 px-4 ml-3 flex-shrink-0"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleFollow(user.id);
                        }}
                      >
                        Follow
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchPage;