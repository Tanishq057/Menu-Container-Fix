import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link, useNavigate } from 'react-router-dom';
import { UniversalShareModal } from './UniversalShareModal';
import { CommentModal } from './CommentModal';
import { PostDetailModal } from './PostDetailModal';
import { 
  Star, 
  MessageSquare, 
  Heart, 
  Share2, 
  MoreHorizontal, 
  CheckCircle2, 
  Eye,
  TrendingUp,
  Layers,
  Mail,
  Phone,
  X,
  Repeat2,
  Bookmark,
  Flag,
  Shield,
  UserPlus,
  UserMinus,
  UserX,
  VolumeX,
  Volume2,
  Plus
} from 'lucide-react';
import { motion } from 'framer-motion';
import { 
  AITool, 
  Post, 
  User, 
  ROUTE_PATHS, 
  formatCurrency, 
  formatCompactNumber, 
  getRelativeTime,
  MOCK_USERS
} from '@/lib/index';
import { demoUsers } from '@/data/index';
import { useAuth } from '@/hooks/useAuth';
import { useUserInteractions } from '@/contexts/UserInteractionsContext';
import { useReplies } from '@/contexts/ReplyContext';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { VideoPlayer } from '@/components/VideoPlayer';
import { ThreadedCommentSystem } from '@/components/ThreadedCommentSystem';
import { ThreadCreator } from '@/components/ThreadCreator';
import { UniversalPostActions } from '@/components/UniversalPostActions';
import { cn } from '@/lib/utils';

/**
 * AIToolCard - Used in AI Network and Profile to showcase AI Tools/Models
 */
export function AIToolCard({ tool }: { tool: AITool }) {
  const navigate = useNavigate();
  const {
    isToolLiked,
    isToolSaved,
    likeTool,
    unlikeTool,
    saveTool,
    unsaveTool
  } = useUserInteractions();
  const seller = MOCK_USERS.find(u => u.id === tool.sellerId);
  const [isTaglineExpanded, setIsTaglineExpanded] = useState(false);
  
  // Use context state instead of local state
  const isLiked = isToolLiked(tool.id);
  const isSaved = isToolSaved(tool.id);
  const [showMoreOptions, setShowMoreOptions] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  
  // Truncate tagline to specific character limit
  const TAGLINE_LIMIT = 120;
  const shouldTruncate = tool.tagline.length > TAGLINE_LIMIT;
  const displayTagline = shouldTruncate && !isTaglineExpanded 
    ? tool.tagline.slice(0, TAGLINE_LIMIT) + '...'
    : tool.tagline;
    
  // Handle card click to navigate to tool details
  const handleCardClick = (e: React.MouseEvent) => {
    // Don't navigate if clicking on interactive elements
    const target = e.target as HTMLElement;
    const isInteractiveElement = target.closest('button') || 
                                target.closest('a') || 
                                target.closest('[role="button"]');
    
    if (!isInteractiveElement) {
      navigate(`/tool/${tool.id}`);
    }
  };
  
  // Handle share functionality
  const handleShare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    console.log('📲 Share button clicked for tool:', tool.name);
    setShowShareModal(true);
  };
  
  // Handle like functionality
  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isLiked) {
      unlikeTool(tool.id);
    } else {
      likeTool(tool.id);
    }
  };
  
  const handleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isSaved) {
      unsaveTool(tool.id);
    } else {
      saveTool(tool.id);
    }
  };
  
  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="w-full h-full"
    >
      {/* X.com Style Tool Card - Fixed Height */}
      <Card 
        className="border border-border bg-card hover:bg-muted/20 transition-colors duration-200 w-full h-full flex flex-col cursor-pointer"
        onClick={handleCardClick}
      >
        {/* Header - Publisher Info */}
        <div className="p-4 pb-3 flex-shrink-0">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  navigate(`/profile/${seller?.id}`);
                }}
                className="hover:opacity-80 transition-opacity"
              >
                <Avatar className="w-10 h-10 border border-border">
                  <AvatarImage src={seller?.avatar} />
                  <AvatarFallback className="text-sm font-medium">{seller?.name[0]}</AvatarFallback>
                </Avatar>
              </button>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      navigate(`/profile/${seller?.id}`);
                    }}
                    className="font-semibold text-foreground truncate hover:text-primary transition-colors"
                  >
                    {seller?.name}
                  </button>
                  <Badge className="bg-primary/10 text-primary text-xs px-2 py-0.5">
                    {tool.type.toUpperCase()}
                  </Badge>
                  {tool.parameters && (
                    <Badge variant="secondary" className="text-xs px-2 py-0.5 font-mono">
                      {tool.parameters}
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground truncate">@{seller?.username}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 relative">
              <span className="font-bold text-primary text-lg">
                {formatCurrency(tool.price)}
              </span>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setShowMoreOptions(!showMoreOptions);
                }}
                className="w-5 h-5 text-muted-foreground hover:text-foreground transition-colors"
              >
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Media Block - Tool Image */}
        <div className="px-4 pb-3 flex-shrink-0">
          <div className="relative aspect-video rounded-2xl overflow-hidden border border-border">
            <img 
              src={tool.imageUrl} 
              alt={tool.name} 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Content - Flexible area */}
        <div className="px-4 pb-3 flex-1 flex flex-col">
          <Link to={`/tool/${tool.id}`} className="group">
            <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors mb-2">
              {tool.name}
            </h3>
          </Link>
          
          {/* Expandable Tagline */}
          <div className="mb-3 flex-1">
            <p className="text-muted-foreground leading-relaxed">
              {displayTagline}
            </p>
            {shouldTruncate && (
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setIsTaglineExpanded(!isTaglineExpanded);
                }}
                className="text-primary hover:text-primary/80 text-sm font-medium mt-1 transition-colors"
              >
                {isTaglineExpanded ? 'Show less' : 'Show more'}
              </button>
            )}
          </div>
          
          {/* Category and Tags */}
          <div className="flex flex-wrap gap-2 mb-3">
            <Badge variant="outline" className="text-xs font-medium">
              {tool.category}
            </Badge>
            {tool.tags.slice(0, 4).map(tag => (
              <span key={tag} className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground">
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Interaction Bar - X.com Style */}
        <div className="px-4 py-3 border-t border-border flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <button 
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  navigate(`/tool/${tool.id}`);
                }}
              >
                <MessageSquare className="w-5 h-5 group-hover:bg-primary/10 rounded-full p-0.5" />
                <span className="text-sm">{formatCompactNumber(tool.commentsCount)}</span>
              </button>
              <button 
                className="flex items-center gap-2 text-muted-foreground hover:text-green-600 transition-colors group relative z-10"
                onClick={handleShare}
                onMouseDown={(e) => e.stopPropagation()}
                onTouchStart={(e) => e.stopPropagation()}
              >
                <Share2 className="w-5 h-5 group-hover:bg-green-600/10 rounded-full p-0.5" />
                <span className="text-sm">{formatCompactNumber(tool.sharesCount || 0)}</span>
              </button>
              <button 
                className={`flex items-center gap-2 transition-colors group ${
                  isLiked ? 'text-red-500' : 'text-muted-foreground hover:text-red-500'
                }`}
                onClick={handleLike}
              >
                <Heart className={`w-5 h-5 group-hover:bg-red-500/10 rounded-full p-0.5 ${
                  isLiked ? 'fill-current' : ''
                }`} />
                <span className="text-sm">
                  {formatCompactNumber(isLiked ? tool.likesCount + 1 : tool.likesCount)}
                </span>
              </button>
            </div>
            <div className="flex items-center">
              <Button 
                variant="outline"
                size="sm" 
                className="h-8 px-6 rounded-full text-sm font-medium"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  navigate(`/tool/${tool.id}`);
                }}
              >
                View Details
              </Button>
            </div>
          </div>
        </div>
        
        {/* More Options Dropdown */}
        {showMoreOptions && (
          <div className="absolute top-16 right-4 z-50 bg-background border border-border rounded-lg shadow-lg py-2 min-w-48">
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setShowMoreOptions(false);
                // Handle save functionality
                alert('Tool saved!');
              }}
              className="w-full px-4 py-2 text-left hover:bg-muted transition-colors flex items-center gap-2"
            >
              <Bookmark className="w-4 h-4" />
              Save Tool
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setShowMoreOptions(false);
                // Handle report functionality
                alert('Report functionality will be implemented');
              }}
              className="w-full px-4 py-2 text-left hover:bg-muted transition-colors flex items-center gap-2"
            >
              <Flag className="w-4 h-4" />
              Report Tool
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setShowMoreOptions(false);
                // Handle not interested functionality
                if (confirm('Are you sure you want to hide this tool? You won\'t see it again.')) {
                  alert('Tool hidden from your feed');
                }
              }}
              className="w-full px-4 py-2 text-left hover:bg-muted transition-colors flex items-center gap-2"
            >
              <Eye className="w-4 h-4" />
              Not Interested
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setShowMoreOptions(false);
                // Handle block publisher functionality
                if (confirm(`Are you sure you want to block ${seller?.name}? You won't see their content anymore.`)) {
                  alert(`${seller?.name} has been blocked`);
                }
              }}
              className="w-full px-4 py-2 text-left hover:bg-muted transition-colors flex items-center gap-2 text-red-600"
            >
              <Shield className="w-4 h-4" />
              Block Publisher
            </button>
          </div>
        )}
      </Card>
      
      {/* Share Modal */}
      <UniversalShareModal 
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
        item={tool}
        itemType="tool"
        title={tool.name}
      />
    </motion.div>
  );
}

/**
 * PostCard - Social feed component (X/LinkedIn mix) - v3.0
 */
export function PostCard({ post, onPostClick }: { post: Post; onPostClick?: () => void }) {
  const { user: currentUser } = useAuth();
  const [showFullContent, setShowFullContent] = useState(false);
  const [showThreadedComments, setShowThreadedComments] = useState(false);
  const [showThreadCreator, setShowThreadCreator] = useState(false);
  const [localPost, setLocalPost] = useState(post);
  
  // Update local post when prop changes
  useEffect(() => {
    setLocalPost(post);
  }, [post]);
  const {
    isPostLiked,
    isPostSaved,
    isPostReposted,
    likePost,
    unlikePost,
    savePost,
    unsavePost,
    repostPost,
    unrepostPost
  } = useUserInteractions();
  const { getReplyCount } = useReplies();
  const navigate = useNavigate();
  const author = MOCK_USERS.find(u => u.id === post.userId) || demoUsers.find(u => u.id === post.userId);
  
  // Use context state instead of local state
  const isLiked = isPostLiked(post.id);
  const isReposted = isPostReposted(post.id);
  const isSaved = isPostSaved(post.id);
  
  // Keep local state for counts (these would come from backend in real app)
  const [likesCount, setLikesCount] = useState(post.likes);
  const [repostsCount, setRepostsCount] = useState(post.reposts || 0);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showCommentModal, setShowCommentModal] = useState(false);
  const [showPostDetail, setShowPostDetail] = useState(false);
  const [showPostOptions, setShowPostOptions] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [menuPosition, setMenuPosition] = useState({ top: 0, right: 0 });
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  
  // Initialize counts from post data
  useEffect(() => {
    setLikesCount(post.likes);
    setRepostsCount(post.reposts || 0);
  }, [post.likes, post.reposts]);

  const handleLike = () => {
    if (isLiked) {
      unlikePost(post.id);
      setLikesCount(prev => prev - 1);
    } else {
      likePost(post.id);
      setLikesCount(prev => prev + 1);
    }
  };

  const handleRepost = () => {
    if (isReposted) {
      unrepostPost(post.id);
      setRepostsCount(prev => prev - 1);
    } else {
      repostPost(post.id);
      setRepostsCount(prev => prev + 1);
    }
  };

  const handleSave = () => {
    if (isSaved) {
      unsavePost(post.id);
    } else {
      savePost(post.id);
    }
  };
  
  // v224 Menu Handlers - Simplified
  const handleSavePost = () => {
    if (isSaved) {
      unsavePost(post.id);
      alert('Post removed from saved');
    } else {
      savePost(post.id);
      alert('Post saved!');
    }
    setShowPostOptions(false);
  };
  
  const handleReportPost = () => {
    setShowPostOptions(false);
    alert('Thank you for your report. We will review this post.');
  };

  
  const updateMenuPosition = () => {
    if (menuButtonRef.current) {
      const rect = menuButtonRef.current.getBoundingClientRect();
      const menuHeight = 400; // Estimated menu height
      const menuWidth = 250; // Estimated menu width
      
      // Calculate optimal position
      let top = rect.bottom + 8;
      let right = window.innerWidth - rect.right;
      
      // Adjust if menu would go off bottom of screen
      if (top + menuHeight > window.innerHeight) {
        top = Math.max(10, rect.top - menuHeight - 8);
      }
      
      // Adjust if menu would go off left side of screen
      if (right + menuWidth > window.innerWidth) {
        right = Math.max(10, window.innerWidth - rect.left - menuWidth);
      }
      
      setMenuPosition({ top, right });
    }
  };
  
  // Update menu position on scroll and resize with throttling
  useEffect(() => {
    if (showPostOptions) {
      let ticking = false;
      
      const handleScroll = () => {
        if (!ticking) {
          requestAnimationFrame(() => {
            updateMenuPosition();
            ticking = false;
          });
          ticking = true;
        }
      };
      
      const handleResize = () => updateMenuPosition();
      
      window.addEventListener('scroll', handleScroll, { passive: true });
      window.addEventListener('resize', handleResize);
      
      return () => {
        window.removeEventListener('scroll', handleScroll);
        window.removeEventListener('resize', handleResize);
      };
    }
  }, [showPostOptions]);
  
  // Handle click outside menu
  useEffect(() => {
    if (showPostOptions) {
      const handleClickOutside = (event: MouseEvent) => {
        if (menuButtonRef.current && !menuButtonRef.current.contains(event.target as Node)) {
          // Check if click is inside the menu
          const menuElement = document.querySelector('[data-menu-version="v224-restored"]');
          if (menuElement && !menuElement.contains(event.target as Node)) {
            setShowPostOptions(false);
          }
        }
      };
      
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [showPostOptions]);
  
  // Don't render if post is hidden
  if (isHidden) {
    return null;
  }

  const handleComment = (content: string) => {
    console.log('New comment:', content);
    // Here you would typically send the comment to your backend
  };

  const handlePostClick = (e: React.MouseEvent) => {
    // If menu is open, close it first and don't open post detail
    if (showPostOptions) {
      setShowPostOptions(false);
      return;
    }
    
    // Only open post detail if clicking on content area (not on buttons)
    const target = e.target as HTMLElement;
    
    // Check if click is on a button, link, or interactive element
    if (target.closest('button') || 
        target.closest('a') || 
        target.closest('[role="button"]') ||
        target.closest('input') ||
        target.closest('textarea')) {
      return; // Don't open modal for interactive elements
    }
    
    // Open post detail modal or call custom handler
    e.preventDefault();
    e.stopPropagation();
    if (onPostClick) {
      onPostClick();
    } else {
      setShowPostDetail(true);
    }
  };

  return (
    <>
      <Card className="border-border bg-card overflow-hidden rounded-xl shadow-sm cursor-pointer" onClick={handlePostClick}>
        <CardHeader className="p-4 flex flex-row items-start justify-between space-y-0">
          <div className="flex gap-3">
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                navigate(`/profile/${author?.username}`);
              }}
              className="hover:opacity-80 transition-opacity"
            >
              <Avatar className="w-11 h-11 border border-border ring-offset-2 ring-primary/10">
                <AvatarImage src={author?.avatar} />
                <AvatarFallback>{author?.name[0]}</AvatarFallback>
              </Avatar>
            </button>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    navigate(`/profile/${author?.username}`);
                  }}
                  className="linkedin-label text-left"
                >
                  {author?.name}
                </button>
                {author?.isVerified && <CheckCircle2 className="w-4 h-4 text-primary fill-primary/10" />}
                <span className="linkedin-body-sm text-muted-foreground">@{author?.username}</span>
                <span className="text-muted-foreground/50">•</span>
                <span className="text-muted-foreground text-xs">{getRelativeTime(post.timestamp)}</span>
              </div>
              <span className="text-xs text-muted-foreground/80">JD Chase Labs</span>
            </div>
          </div>
          <div className="relative">
            <Button
              ref={menuButtonRef}
              variant="ghost" 
              size="icon" 
              className="text-muted-foreground h-8 w-8"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                updateMenuPosition();
                setShowPostOptions(!showPostOptions);
              }}
            >
              <MoreHorizontal className="w-4 h-4" />
            </Button>
            
            {/* Menu rendered inline - inside relative container */}
            {showPostOptions && (
              <div 
                className="absolute z-[9999] bg-background border border-border rounded-lg shadow-xl py-2 min-w-52 max-w-xs max-h-[80vh] overflow-y-auto right-0 top-full mt-2" 
                data-menu-version="v224-restored"
                onClick={(e) => e.stopPropagation()}
              >
              {/* Original v224 Meatball Menu - Complete Options */}
              
              {/* For Other Users' Posts */}
              {currentUser?.id !== author?.id && (
                <>
                  {/* Follow/Unfollow */}
                  <button
                    onClick={() => {
                      const newFollowState = !author?.isFollowing;
                      // Update author follow state (in real app, this would be API call)
                      if (author) author.isFollowing = newFollowState;
                      setShowPostOptions(false);
                      alert(newFollowState ? `Following @${author?.username}` : `Unfollowed @${author?.username}`);
                    }}
                    className="w-full px-4 py-2 text-left hover:bg-muted transition-colors flex items-center gap-2"
                  >
                    {author?.isFollowing ? (
                      <UserMinus className="w-4 h-4" />
                    ) : (
                      <UserPlus className="w-4 h-4" />
                    )}
                    {author?.isFollowing ? `Unfollow @${author?.username}` : `Follow @${author?.username}`}
                  </button>
                  
                  {/* Mute */}
                  <button
                    onClick={() => {
                      setShowPostOptions(false);
                      alert(`Muted @${author?.username}`);
                    }}
                    className="w-full px-4 py-2 text-left hover:bg-muted transition-colors flex items-center gap-2"
                  >
                    <VolumeX className="w-4 h-4" />
                    Mute @{author?.username}
                  </button>
                  
                  {/* Block */}
                  <button
                    onClick={() => {
                      setShowPostOptions(false);
                      alert(`Blocked @${author?.username}`);
                    }}
                    className="w-full px-4 py-2 text-left hover:bg-muted transition-colors flex items-center gap-2"
                  >
                    <UserX className="w-4 h-4" />
                    Block @{author?.username}
                  </button>
                  
                  {/* Separator */}
                  <div className="border-t border-border my-1" />
                </>
              )}
              
              {/* Universal Options for All Posts */}
              
              {/* Share Post */}
              <button
                onClick={() => {
                  setShowPostOptions(false);
                  setShowShareModal(true);
                }}
                className="w-full px-4 py-2 text-left hover:bg-muted transition-colors flex items-center gap-2"
              >
                <Share2 className="w-4 h-4" />
                Share post
              </button>
              
              {/* Not interested in this post - Only for other users' posts */}
              {currentUser?.id !== author?.id && (
                <button
                  onClick={() => {
                    setIsHidden(true);
                    setShowPostOptions(false);
                    alert('Thanks. You will see fewer posts like this.');
                  }}
                  className="w-full px-4 py-2 text-left hover:bg-muted transition-colors flex items-center gap-2"
                >
                  <Eye className="w-4 h-4" />
                  Not interested in this post
                </button>
              )}
              
              {/* Report post - Only for other users' posts */}
              {currentUser?.id !== author?.id && (
                <button
                  onClick={handleReportPost}
                  className="w-full px-4 py-2 text-left hover:bg-muted transition-colors flex items-center gap-2"
                >
                  <Flag className="w-4 h-4" />
                  Report post
                </button>
              )}
              
              {/* For Own Posts Only */}
              {currentUser?.id === author?.id && (
                <>
                  <div className="border-t border-border my-1" />
                  
                  {/* Pin to profile */}
                  <button
                    onClick={() => {
                      setShowPostOptions(false);
                      alert('Post pinned to your profile');
                    }}
                    className="w-full px-4 py-2 text-left hover:bg-muted transition-colors flex items-center gap-2"
                  >
                    <Star className="w-4 h-4" />
                    Pin to your profile
                  </button>
                  
                  {/* Change who can reply */}
                  <button
                    onClick={() => {
                      setShowPostOptions(false);
                      alert('Change reply settings');
                    }}
                    className="w-full px-4 py-2 text-left hover:bg-muted transition-colors flex items-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Change who can reply
                  </button>
                  
                  {/* Delete */}
                  <button
                    onClick={() => {
                      if (confirm('Are you sure you want to delete this post?')) {
                        console.log('Deleting post:', post.id);
                        setShowPostOptions(false);
                        alert('Post deleted!');
                      }
                    }}
                    className="w-full px-4 py-2 text-left hover:bg-muted transition-colors flex items-center gap-2 text-red-600"
                  >
                    <X className="w-4 h-4" />
                    Delete
                  </button>
                </>
              )}
              </div>
            )}
          </div>
        </CardHeader>

        <CardContent className="p-4 pt-0">
          {/* Post Content with Character Limit */}
          <div className="linkedin-body-lg text-foreground whitespace-pre-wrap">
            {post.content.length > 140 && !showFullContent ? (
              <>
                {post.content.substring(0, 140)}...
                <button
                  onClick={() => setShowFullContent(true)}
                  className="text-primary hover:underline ml-2 font-medium"
                >
                  Show more
                </button>
              </>
            ) : (
              <>
                {post.content}
                {post.content.length > 140 && showFullContent && (
                  <button
                    onClick={() => setShowFullContent(false)}
                    className="text-primary hover:underline ml-2 font-medium"
                  >
                    Show less
                  </button>
                )}
              </>
            )}
          </div>
          {post.media && (
            <div className="mt-3 rounded-xl overflow-hidden border border-border/50">
              <img src={post.media} alt="Post media" className="w-full object-cover max-h-[400px] hover:opacity-95 transition-opacity" />
            </div>
          )}
          
          {/* Video Content */}
          {(post as any).videos && (post as any).videos.length > 0 && (
            <div className="mt-3 space-y-3">
              {(post as any).videos.map((video: string, index: number) => (
                <VideoPlayer
                  key={index}
                  src={video}
                  className="w-full rounded-xl overflow-hidden"
                  autoPlay={false}
                />
              ))}
            </div>
          )}
          
          {/* Images */}
          {(post as any).images && (post as any).images.length > 0 && (
            <div className="mt-3 grid gap-2 rounded-xl overflow-hidden">
              {(post as any).images.length === 1 ? (
                <img 
                  src={(post as any).images[0]} 
                  alt="Post image" 
                  className="w-full object-cover max-h-[400px] hover:opacity-95 transition-opacity" 
                />
              ) : (
                <div className={`grid gap-2 ${
                  (post as any).images.length === 2 ? 'grid-cols-2' : 
                  (post as any).images.length === 3 ? 'grid-cols-2' : 
                  'grid-cols-2'
                }`}>
                  {(post as any).images.map((image: string, index: number) => (
                    <img 
                      key={index}
                      src={image} 
                      alt={`Post image ${index + 1}`} 
                      className={`w-full object-cover hover:opacity-95 transition-opacity ${
                        (post as any).images.length === 3 && index === 0 ? 'row-span-2 h-full' : 'h-48'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </CardContent>

        <CardFooter className="p-2 px-4 border-t border-border/40">
          {/* Universal Post Actions */}
          <UniversalPostActions 
            post={localPost}
            size="sm"
            variant="default"
            className="w-full"
          />
        </CardFooter>
      </Card>

      {/* Modals */}
      <UniversalShareModal 
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
        item={post}
        itemType="post"
        title={`Post by ${author?.name || 'User'}`}
      />
      
      {/* Threaded Comment System Modal */}
      {showThreadedComments && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="w-full max-w-2xl max-h-[90vh] bg-background rounded-lg shadow-lg">
            <ThreadedCommentSystem 
              post={post}
              onClose={() => setShowThreadedComments(false)}
              isModal={true}
            />
          </div>
        </div>
      )}
      
      {/* Thread Creator Modal */}
      <ThreadCreator
        initialPost={post}
        onThreadCreate={(threadPosts) => {
          console.log('Thread created:', threadPosts);
          // TODO: Handle thread creation with PostDistribution context
        }}
        onClose={() => setShowThreadCreator(false)}
        isOpen={showThreadCreator}
      />
      
      <PostDetailModal
        isOpen={showPostDetail}
        onClose={() => setShowPostDetail(false)}
        post={post}
        onLike={handleLike}
        onRepost={handleRepost}
        onShare={() => setShowShareModal(true)}
        onComment={handleComment}
      />
    </>
  );
}

/**
 * UserCard - Discovery card for following new users/companies
 */
export function UserCard({ user }: { user: User }) {
  return (
    <Card className="border-border bg-card p-4 hover:bg-accent/5 transition-colors cursor-pointer group">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar className="w-12 h-12">
            <AvatarImage src={user.avatar} />
            <AvatarFallback>{user.name[0]}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <h4 className="font-bold text-sm">{user.name}</h4>
              {user.isVerified && <CheckCircle2 className="w-3.5 h-3.5 text-primary" />}
            </div>
            <span className="text-xs text-muted-foreground">@{user.username}</span>
            <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{user.bio}</p>
          </div>
        </div>
        <Button size="sm" variant="outline" className="rounded-full font-bold h-8 group-hover:bg-primary group-hover:text-primary-foreground transition-all">
          Follow
        </Button>
      </div>
    </Card>
  );
}

/**
 * TrendingCard - Sidebar component for hot topics or tools
 */
export function TrendingCard({ title, items }: { title: string, items: any[] }) {
  return (
    <Card className="border-border bg-card overflow-hidden">
      <div className="p-4 border-b border-border flex items-center gap-2">
        <TrendingUp className="w-4 h-4 text-primary" />
        <h3 className="font-bold">{title}</h3>
      </div>
      <div className="flex flex-col">
        {items.map((item, idx) => (
          <div 
            key={idx} 
            className="p-4 hover:bg-accent/50 transition-colors cursor-pointer border-b border-border/50 last:border-0 group"
          >
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">
                  {item.category || 'Trending'}
                </span>
                <h4 className="font-semibold text-sm group-hover:text-primary transition-colors">
                  {item.name || item.tag || item.content}
                </h4>
                <span className="text-xs text-muted-foreground">
                  {item.stat || `${formatCompactNumber(item.count || 0)} posts`}
                </span>
              </div>
              {item.imageUrl && (
                <img src={item.imageUrl} alt="" className="w-12 h-12 rounded-lg object-cover" />
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="p-3 bg-muted/20">
        <Button variant="link" className="text-primary text-xs p-0 h-auto font-bold">
          Show more
        </Button>
      </div>
    </Card>
  );
}

/**
 * XPostStyleToolCard - X.com style tool card with profile at top and tool details below
 */
export function XPostStyleToolCard({ tool }: { tool: AITool }) {
  const navigate = useNavigate();
  const seller = MOCK_USERS.find(u => u.id === tool.sellerId);
  const [showShareModal, setShowShareModal] = useState(false);
  
  const formatCurrency = (price: number | 'free') => {
    if (price === 'free') return 'Free';
    return `$${price}`;
  };
  
  // Handle share functionality
  const handleShare = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const shareData = {
      title: tool.name,
      text: tool.tagline,
      url: `${window.location.origin}/tool/${tool.id}`
    };
    
    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (error) {
        console.log('Share cancelled');
      }
    } else {
      // Fallback: copy to clipboard
      try {
        await navigator.clipboard.writeText(shareData.url);
        alert('Link copied to clipboard!');
      } catch (error) {
        console.error('Failed to copy link');
      }
    }
  };

  const formatCompactNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="bg-card border border-border rounded-2xl p-4 hover:shadow-lg transition-all duration-300 cursor-pointer h-full flex flex-col"
      onClick={() => navigate(`/tool/${tool.id}`)}
    >
      {/* Profile Header - X.com Style */}
      <div className="flex items-start gap-3 mb-4">
        <img 
          src={seller?.avatar} 
          alt={seller?.name}
          className="w-10 h-10 rounded-full flex-shrink-0"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h4 className="font-semibold text-sm truncate">{seller?.name}</h4>
            {seller?.isVerified && (
              <div className="w-4 h-4 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-primary-foreground text-xs">✓</span>
              </div>
            )}
            <span className="text-xs text-muted-foreground">@{seller?.username}</span>
          </div>
          <p className="text-xs text-muted-foreground">
            {new Date(tool.publishedAt).toLocaleDateString()}
          </p>
        </div>
        <button className="p-1 hover:bg-accent rounded-full transition-colors">
          <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>

      {/* Tool Content - Like X.com post content */}
      <div className="space-y-3 flex-1 flex flex-col">
        {/* Tool Image */}
        <div className="relative aspect-video overflow-hidden rounded-xl bg-muted">
          <img 
            src={tool.imageUrl} 
            alt={tool.name} 
            className="w-full h-full object-cover"
          />
          <div className="absolute top-2 right-2 flex gap-2">
            <Badge className="bg-background/90 backdrop-blur-sm text-foreground border-none text-xs">
              {tool.type === 'Tools' ? <Layers className="w-3 h-3 mr-1" /> : null}
              {tool.type.toUpperCase()}
            </Badge>
            {tool.parameters && (
              <Badge variant="secondary" className="bg-primary/90 text-primary-foreground border-none font-mono text-xs">
                {tool.parameters}
              </Badge>
            )}
          </div>
        </div>

        {/* Tool Details */}
        <div className="space-y-2 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-bold text-lg leading-tight hover:text-primary transition-colors">
              {tool.name}
            </h3>
            <span className="font-bold text-primary text-lg flex-shrink-0">
              {formatCurrency(tool.price)}
            </span>
          </div>
          
          <p className="text-muted-foreground text-sm line-clamp-2">
            {tool.tagline}
          </p>

          {/* Category Only */}
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground text-xs font-medium uppercase bg-secondary/50 px-2 py-1 rounded-full">{tool.category}</span>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1 min-h-[28px] items-start">
            {tool.tags.slice(0, 3).map(tag => (
              <span key={tag} className="text-xs px-2 py-1 rounded-full bg-secondary text-secondary-foreground font-medium">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Engagement Footer - X.com Style */}
      <div className="pt-3 mt-3 border-t border-border/50 space-y-3">
        {/* Engagement Metrics */}
        <div className="flex items-center gap-6 text-muted-foreground">
          <button 
            className="flex items-center gap-1 hover:text-blue-500 transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/tool/${tool.id}`);
            }}
          >
            <MessageSquare className="w-4 h-4" />
            <span className="text-xs">{formatCompactNumber(tool.commentsCount || 0)}</span>
          </button>
          
          <button className="flex items-center gap-1 hover:text-red-500 transition-colors">
            <Heart className="w-4 h-4" />
            <span className="text-xs">{formatCompactNumber(tool.likesCount || 0)}</span>
          </button>
          
          <button 
            className="flex items-center gap-1 hover:text-green-500 transition-colors relative z-10"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              console.log('📲 XPost Share button clicked for tool:', tool.name);
              setShowShareModal(true);
            }}
            onMouseDown={(e) => e.stopPropagation()}
            onTouchStart={(e) => e.stopPropagation()}
          >
            <Share2 className="w-4 h-4" />
            <span className="text-xs">{formatCompactNumber(tool.sharesCount || 0)}</span>
          </button>
        </div>
        
        {/* View Details Button - Full Width Below */}
        <Button 
          className="w-full h-10 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/tool/${tool.id}`);
          }}
        >
          View Details
        </Button>
      </div>
      
      {/* Share Modal */}
      <UniversalShareModal 
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
        item={tool}
        itemType="tool"
        title={tool.name}
      />
    </motion.div>
  );
}
