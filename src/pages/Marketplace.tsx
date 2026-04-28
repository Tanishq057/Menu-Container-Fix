import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, 
  Filter, 
  ChevronDown, 
  TrendingUp, 
  Zap, 
  Award,
  Code,
  Headphones,
  Image as ImageIcon,
  Cpu,
  BookOpen,
  Sparkles,
  MessageSquare,
  Heart,
  Layers,
  Star,
  Eye,
  MoreHorizontal,
  Upload,
  Plus,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { AITool, ROUTE_PATHS } from '@/lib/index';
import { demoAITools } from '@/data/index';
import { IMAGES } from '@/assets/images';
import { useRefresh } from '@/contexts/RefreshContext';
import { AIToolCard } from '@/components/Cards';
import { SEO } from '@/components/SEO';
import { RefreshableContent } from '@/components/RefreshableContent';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';

const CATEGORIES = [
  { id: 'All', label: 'All Categories', icon: Sparkles },
  { id: 'LLM', label: 'Large Language Models', icon: Cpu },
  { id: 'Computer Vision', label: 'Computer Vision', icon: ImageIcon },
  { id: 'Audio', label: 'Audio & Speech', icon: Headphones },
  { id: 'NLP', label: 'Natural Language Processing', icon: BookOpen },
  { id: 'Code', label: 'Code Generation', icon: Code },
  { id: 'Automation', label: 'Automation & RPA', icon: Zap },
  { id: 'Data Analytics', label: 'Data Analytics', icon: TrendingUp },
  { id: 'Chatbots', label: 'Chatbots & Virtual Assistants', icon: MessageSquare },
  { id: 'Speech Recognition', label: 'Speech Recognition', icon: Headphones },
  { id: 'Sentiment Analysis', label: 'Sentiment Analysis', icon: Heart },
  { id: 'Predictive Analytics', label: 'Predictive Analytics', icon: TrendingUp },
  { id: 'API', label: 'APIs & Services', icon: Layers },
  { id: 'Research', label: 'Research Tools', icon: BookOpen },
  { id: 'Other', label: 'Other', icon: Sparkles }
];

export default function Marketplace() {
  const navigate = useNavigate();
  const { tools, refreshAITools, isAIRefreshing } = useRefresh();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedPrice, setSelectedPrice] = useState('All');
  const [sortBy, setSortBy] = useState('latest');
  const [activeTab, setActiveTab] = useState<'social' | 'marketplace'>('marketplace');
  const [showPublishOptions, setShowPublishOptions] = useState(false);
  const [showCreatePost, setShowCreatePost] = useState(false);
  
  // Handle refresh for mobile pull-to-refresh
  const handleRefresh = refreshAITools;

  const filteredTools = useMemo(() => {
    return tools.filter(tool => {
      const searchLower = searchQuery.toLowerCase();
      
      // Enhanced search across multiple fields
      const matchesSearch = searchQuery === '' || 
        tool.name.toLowerCase().includes(searchLower) ||
        tool.tagline.toLowerCase().includes(searchLower) ||
        tool.description.toLowerCase().includes(searchLower) ||
        tool.tags.some(tag => tag.toLowerCase().includes(searchLower)) ||
        (tool.hashtags && tool.hashtags.some(hashtag => hashtag.toLowerCase().includes(searchLower))) ||
        tool.category.toLowerCase().includes(searchLower) ||
        (tool.customCategory && tool.customCategory.toLowerCase().includes(searchLower)) ||
        (tool.useCases && tool.useCases.some(useCase => useCase.toLowerCase().includes(searchLower)));
      
      const matchesCategory = selectedCategory === 'All' || tool.category === selectedCategory;
      const matchesType = selectedType === 'All' || tool.type === selectedType.toLowerCase();
      const matchesPrice = selectedPrice === 'All' || 
        (selectedPrice === 'Free' && tool.price === 'free') ||
        (selectedPrice === 'Paid' && tool.price !== 'free');
      
      return matchesSearch && matchesCategory && matchesType && matchesPrice;
    }).sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.rating - a.rating;
        case 'engagement':
          const engagementA = (a.likesCount || 0) + (a.commentsCount || 0) + (a.sharesCount || 0);
          const engagementB = (b.likesCount || 0) + (b.commentsCount || 0) + (b.sharesCount || 0);
          return engagementB - engagementA;
        case 'price_asc':
          const priceA = a.price === 'free' ? 0 : (typeof a.price === 'number' ? a.price : 0);
          const priceB = b.price === 'free' ? 0 : (typeof b.price === 'number' ? b.price : 0);
          return priceA - priceB;
        case 'latest':
        default:
          return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
      }
    });
  }, [tools, searchQuery, selectedCategory, selectedType, selectedPrice, sortBy]);

  const featuredTools = useMemo(() => 
    demoAITools.filter(t => t.rating >= 4.8).slice(0, 6)
  , []);

  // Force complete meta tag refresh to override any caching
  useEffect(() => {
    // Clear and reset document title
    document.title = 'AI Network | JD Chase';
    
    // Force refresh of all meta tags by removing and re-adding them
    const metaTags = document.querySelectorAll('meta[name="description"], meta[property="og:title"], meta[property="og:description"]');
    metaTags.forEach(tag => tag.remove());
    
    // Force a re-render of the SEO component
    setTimeout(() => {
      window.dispatchEvent(new Event('resize'));
    }, 100);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="AI Network"
        description="Discover and explore cutting-edge AI tools, APIs, and services. Find the perfect AI solution for your projects with our curated AI Network of innovative artificial intelligence technologies."
        keywords="AI tools, artificial intelligence, machine learning, AI Network, AI APIs, AI services, neural networks, deep learning, AI solutions"
        canonical={`${window.location.origin}/ai-network`}
      />
      {/* Header with Tabs - X.com Style */}
      <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="flex items-center justify-between px-4">
          <div className="flex flex-1">
          <button
            onClick={() => {
              setActiveTab('social');
              navigate(ROUTE_PATHS.HOME);
            }}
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
            onClick={() => setActiveTab('marketplace')}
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
          
          {/* Publish Button */}
          <Button 
            onClick={() => setShowPublishOptions(true)}
            className="ml-4 px-4 py-2 rounded-full font-semibold"
          >
            Publish
          </Button>
        </div>
      </div>
      
      {/* Main AI Network Area */}
      <main className="w-full pb-24 pt-6">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          
          {/* Search Bar */}
          <div className="mb-6">
            <div className="relative group max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <Input 
                placeholder="Search for models, tools, or developers..."
                className="pl-12 h-12 rounded-xl border-border bg-card focus-visible:ring-primary/20 transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Compact Filters Row */}
          <div className="mb-8">
            <div className="flex flex-wrap gap-4 items-center justify-center">
              
              {/* Category Dropdown */}
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-48 h-10">
                  <div className="flex items-center gap-2">
                    <Filter className="w-4 h-4" />
                    <SelectValue placeholder="Category" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id}>
                      <div className="flex items-center gap-2">
                        <cat.icon className="w-4 h-4" />
                        {cat.label}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Type Filter */}
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger className="w-32 h-10">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Types</SelectItem>
                  <SelectItem value="Tool">Tools</SelectItem>
                  <SelectItem value="Model">Models</SelectItem>
                  <SelectItem value="Api">APIs</SelectItem>
                </SelectContent>
              </Select>

              {/* Price Filter */}
              <Select value={selectedPrice} onValueChange={setSelectedPrice}>
                <SelectTrigger className="w-32 h-10">
                  <SelectValue placeholder="Price" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Prices</SelectItem>
                  <SelectItem value="Free">Free</SelectItem>
                  <SelectItem value="Paid">Paid</SelectItem>
                </SelectContent>
              </Select>

              {/* Sort By */}
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-40 h-10">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="latest">Latest</SelectItem>
                  <SelectItem value="rating">Top Rated</SelectItem>
                  <SelectItem value="engagement">Most Popular</SelectItem>
                  <SelectItem value="price_asc">Lowest Price</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
        
        <RefreshableContent onRefresh={handleRefresh}>
          <div className="w-full px-4 sm:px-6 lg:px-8">
          {/* Featured Section */}
          {searchQuery === '' && selectedCategory === 'All' && (
            <div className="mb-12">
              <div className="flex items-center gap-2 mb-6">
                <Award className="w-5 h-5 text-amber-500" />
                <h3 className="text-xl font-bold">Top Rated This Week</h3>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 auto-rows-fr">
                {featuredTools.map(tool => (
                  <AIToolCard key={`featured-${tool.id}`} tool={tool} />
                ))}
              </div>
            </div>
          )}

          {/* Tools Grid */}
          {filteredTools.length > 0 ? (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold">
                  {selectedCategory === 'All' ? 'All Tools' : `${selectedCategory} Tools`}
                  <span className="text-muted-foreground font-normal ml-2">
                    ({filteredTools.length} {filteredTools.length === 1 ? 'tool' : 'tools'})
                  </span>
                </h3>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 auto-rows-fr">
                {filteredTools.map((tool) => (
                  <AIToolCard key={tool.id} tool={tool} />
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="bg-muted rounded-full p-6 mb-4">
                <Search className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">No tools found</h3>
              <p className="text-muted-foreground max-w-md">
                Try adjusting your search terms or filters to find what you're looking for.
              </p>
            </div>
          )}
          </div>
        </RefreshableContent>
      </main>
      
      {/* Publish Options Modal */}
      {showPublishOptions && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/30 backdrop-blur-[2px]">
          <div className="bg-card border border-border rounded-2xl w-full max-w-lg mx-4 shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="text-xl font-bold">What would you like to publish?</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowPublishOptions(false)}
                className="h-8 w-8 p-0"
              >
                <X className="h-4 w-4" />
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
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/30 backdrop-blur-[2px]">
          <div className="bg-card border border-border rounded-2xl w-full max-w-2xl mx-4 shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="text-xl font-bold">Create Post</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowCreatePost(false)}
                className="h-8 w-8 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="p-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-primary font-bold text-lg">M</span>
                </div>
                <div className="flex-1">
                  <textarea
                    placeholder="What's happening in AI?"
                    className="w-full min-h-[120px] p-4 border border-border rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" className="gap-2">
                        <ImageIcon className="w-4 h-4" />
                        Photo
                      </Button>
                      <Button variant="ghost" size="sm" className="gap-2">
                        <Code className="w-4 h-4" />
                        Code
                      </Button>
                    </div>
                    <Button 
                      onClick={() => {
                        // Handle post creation
                        setShowCreatePost(false);
                      }}
                      className="px-6"
                    >
                      Post
                    </Button>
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