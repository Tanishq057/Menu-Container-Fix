import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft,
  Users, 
  Crown, 
  Lock,
  Globe,
  Calendar,
  Settings,
  MoreHorizontal,
  Heart,
  MessageCircle,
  Repeat2,
  Share,
  Bookmark,
  UserPlus,
  UserMinus,
  Shield,
  Clock,
  MapPin,
  Link as LinkIcon,
  Bell,
  BellOff,
  ExternalLink,
  UserX,
  Volume2,
  VolumeX,
  Flag
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SEO } from '@/components/SEO';
import { ROUTE_PATHS } from '@/lib/index';
import { IMAGES } from '@/assets/images';
import { UniversalShareModal } from '@/components/UniversalShareModal';
import { CommentModal } from '@/components/CommentModal';
import { PostDetailModal } from '@/components/PostDetailModal';
import { InlinePostDetail } from '@/components/InlinePostDetail';

// Club interface
interface ClubMember {
  id: string;
  name: string;
  username: string;
  avatar: string;
  role: 'owner' | 'admin' | 'member';
  joinedDate: string;
  isVerified?: boolean;
}

interface ClubPost {
  id: string;
  author: ClubMember;
  content: string;
  timestamp: string;
  likes: number;
  comments: number;
  reposts: number;
  isLiked: boolean;
  isReposted: boolean;
  images?: string[];
}

interface ClubRule {
  id: string;
  title: string;
  description: string;
}

interface ClubDetails {
  id: string;
  name: string;
  description: string;
  category: string;
  memberCount: number;
  isPrivate: boolean;
  coverImage: string;
  avatar: string;
  isJoined: boolean;
  isVerified: boolean;
  createdDate: string;
  location?: string;
  website?: string;
  joinPolicy: 'everyone' | 'approval' | 'invite-only';
  tags: string[];
  rules: ClubRule[];
  admins: ClubMember[];
  recentMembers: ClubMember[];
  topPosts: ClubPost[];
  latestPosts: ClubPost[];
}

// Mock club data
const mockClubData: ClubDetails = {
  id: 'ai-innovators',
  name: 'AI Innovators Hub',
  description: 'Connect with AI researchers, developers, and enthusiasts. Share insights, discuss breakthroughs, and collaborate on cutting-edge projects. Join our community of forward-thinking individuals pushing the boundaries of artificial intelligence.',
  category: 'Technology',
  memberCount: 12500,
  isPrivate: false,
  coverImage: IMAGES.TECH_CLUB_1,
  avatar: IMAGES.TECH_CLUB_2,
  isJoined: true,
  isVerified: true,
  createdDate: '2024-03-15',
  location: 'Global',
  website: 'https://ai-innovators.com',
  joinPolicy: 'everyone',
  tags: ['AI', 'Machine Learning', 'Research', 'Innovation', 'Technology'],
  rules: [
    {
      id: '1',
      title: 'Be respectful and professional',
      description: 'Treat all members with respect. No harassment, discrimination, or offensive language.'
    },
    {
      id: '2',
      title: 'Stay on topic',
      description: 'Keep discussions related to AI, machine learning, and technology innovation.'
    },
    {
      id: '3',
      title: 'No spam or self-promotion',
      description: 'Avoid excessive self-promotion. Share valuable content that benefits the community.'
    },
    {
      id: '4',
      title: 'Cite your sources',
      description: 'When sharing research or data, provide proper citations and sources.'
    }
  ],
  admins: [
    {
      id: 'admin1',
      name: 'Dr. Sarah Chen',
      username: 'sarahchen_ai',
      avatar: IMAGES.DESIGN_CLUB_2,
      role: 'owner',
      joinedDate: '2024-03-15',
      isVerified: true
    },
    {
      id: 'admin2',
      name: 'Alex Kumar',
      username: 'alexkumar_ml',
      avatar: IMAGES.STARTUP_CLUB_2,
      role: 'admin',
      joinedDate: '2024-03-20',
      isVerified: false
    }
  ],
  recentMembers: [
    {
      id: 'member1',
      name: 'Maria Garcia',
      username: 'maria_ai',
      avatar: IMAGES.CLUB_COMMUNITY_3,
      role: 'member',
      joinedDate: '2026-02-10'
    },
    {
      id: 'member2',
      name: 'John Smith',
      username: 'johnsmith_dev',
      avatar: IMAGES.DESIGN_CLUB_3,
      role: 'member',
      joinedDate: '2026-02-08'
    },
    {
      id: 'member3',
      name: 'Lisa Wang',
      username: 'lisa_research',
      avatar: IMAGES.STARTUP_CLUB_3,
      role: 'member',
      joinedDate: '2026-02-05'
    }
  ],
  topPosts: [
    {
      id: 'post1',
      author: {
        id: 'admin1',
        name: 'Dr. Sarah Chen',
        username: 'sarahchen_ai',
        avatar: IMAGES.DESIGN_CLUB_2,
        role: 'owner',
        joinedDate: '2024-03-15',
        isVerified: true
      },
      content: 'Exciting breakthrough in transformer architecture! Our team just published a paper on attention mechanisms that reduce computational complexity by 40%. What are your thoughts on the future of efficient AI models? 🚀 #AI #Research',
      timestamp: '2026-02-13T10:30:00Z',
      likes: 245,
      comments: 67,
      reposts: 89,
      isLiked: true,
      isReposted: false,
      images: [IMAGES.TECH_CLUB_3]
    },
    {
      id: 'post2',
      author: {
        id: 'member1',
        name: 'Maria Garcia',
        username: 'maria_ai',
        avatar: IMAGES.CLUB_COMMUNITY_3,
        role: 'member',
        joinedDate: '2026-02-10'
      },
      content: 'Just finished implementing a RAG system for our startup. The results are incredible! 95% accuracy improvement in domain-specific queries. Happy to share insights with the community. #RAG #LLM #Startup',
      timestamp: '2026-02-12T15:45:00Z',
      likes: 189,
      comments: 43,
      reposts: 56,
      isLiked: false,
      isReposted: true
    }
  ],
  latestPosts: [
    {
      id: 'post3',
      author: {
        id: 'member2',
        name: 'John Smith',
        username: 'johnsmith_dev',
        avatar: IMAGES.DESIGN_CLUB_3,
        role: 'member',
        joinedDate: '2026-02-08'
      },
      content: 'Working on a new computer vision project for medical imaging. Any recommendations for datasets and preprocessing techniques? Looking for community input! 🏥 #ComputerVision #MedicalAI',
      timestamp: '2026-02-14T08:15:00Z',
      likes: 34,
      comments: 12,
      reposts: 8,
      isLiked: false,
      isReposted: false
    },
    {
      id: 'post4',
      author: {
        id: 'admin2',
        name: 'Alex Kumar',
        username: 'alexkumar_ml',
        avatar: IMAGES.STARTUP_CLUB_2,
        role: 'admin',
        joinedDate: '2024-03-20'
      },
      content: 'Weekly AI News Roundup 📰\n\n• OpenAI releases new multimodal capabilities\n• Google announces Gemini Pro updates\n• Meta open-sources new vision transformer\n• NVIDIA unveils next-gen AI chips\n\nWhat caught your attention this week?',
      timestamp: '2026-02-13T18:00:00Z',
      likes: 156,
      comments: 28,
      reposts: 45,
      isLiked: true,
      isReposted: false
    }
  ]
};

export default function ClubDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [club, setClub] = useState<ClubDetails | null>(null);
  const [activeTab, setActiveTab] = useState('top');
  const [isNotificationsEnabled, setIsNotificationsEnabled] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [selectedPost, setSelectedPost] = useState<ClubPost | null>(null);

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo({ top: 0, behavior: 'instant' });
    
    // In a real app, you would fetch club data based on the ID
    // For now, we'll use mock data
    setClub(mockClubData);
  }, [id]);

  const formatMemberCount = (count: number) => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    } else if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toString();
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${diffInHours}h`;
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      return `${diffInDays}d`;
    }
  };

  const handleJoinLeave = () => {
    if (club) {
      setClub({
        ...club,
        isJoined: !club.isJoined,
        memberCount: club.isJoined ? club.memberCount - 1 : club.memberCount + 1
      });
    }
  };

  const handlePostAction = (postId: string, action: 'like' | 'repost') => {
    if (!club) return;

    const updatePosts = (posts: ClubPost[]) => 
      posts.map(post => {
        if (post.id === postId) {
          if (action === 'like') {
            return {
              ...post,
              isLiked: !post.isLiked,
              likes: post.isLiked ? post.likes - 1 : post.likes + 1
            };
          } else if (action === 'repost') {
            return {
              ...post,
              isReposted: !post.isReposted,
              reposts: post.isReposted ? post.reposts - 1 : post.reposts + 1
            };
          }
        }
        return post;
      });

    setClub({
      ...club,
      topPosts: updatePosts(club.topPosts),
      latestPosts: updatePosts(club.latestPosts)
    });
  };

  if (!club) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Club not found</h3>
          <p className="text-muted-foreground mb-4">The club you're looking for doesn't exist.</p>
          <Button onClick={() => navigate(ROUTE_PATHS.CLUBS)}>
            Back to Clubs
          </Button>
        </div>
      </div>
    );
  }

  const PostCard = ({ post }: { post: ClubPost }) => {
    const [showCommentModal, setShowCommentModal] = useState(false);
    const [showPostShareModal, setShowPostShareModal] = useState(false);
    const [showMoreOptions, setShowMoreOptions] = useState(false);
    const [isSaved, setIsSaved] = useState(false);
    const [isBlocked, setIsBlocked] = useState(false);
    const [isFollowing, setIsFollowing] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [showReportModal, setShowReportModal] = useState(false);
    
    const handleComment = (commentText: string) => {
      console.log('Comment added:', commentText);
      // Here you would implement the comment functionality
      setShowCommentModal(false);
    };
    
    const handleShare = () => {
      setShowPostShareModal(true);
    };
    
    const handleSave = () => {
      setIsSaved(!isSaved);
    };
    
    const handleBlock = () => {
      setIsBlocked(!isBlocked);
      console.log(`${isBlocked ? 'Unblocked' : 'Blocked'} user:`, post.author.username);
    };
    
    const handleFollow = () => {
      setIsFollowing(!isFollowing);
      console.log(`${isFollowing ? 'Unfollowed' : 'Followed'} user:`, post.author.username);
    };
    
    const handleMute = () => {
      setIsMuted(!isMuted);
      console.log(`${isMuted ? 'Unmuted' : 'Muted'} user:`, post.author.username);
    };
    
    const handleReport = () => {
      setShowReportModal(true);
      console.log('Report post:', post.id);
    };
    
    return (
    <>
    <div 
      className="border-b border-border p-4 hover:bg-muted/30 transition-colors cursor-pointer"
      onClick={() => setSelectedPost(post)}
    >
      <div className="flex gap-3">
        <Avatar className="w-10 h-10 flex-shrink-0">
          <AvatarImage src={post.author.avatar} />
          <AvatarFallback>{post.author.name[0]}</AvatarFallback>
        </Avatar>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-semibold truncate">{post.author.name}</span>
            {post.author.isVerified && (
              <Crown className="w-4 h-4 text-primary flex-shrink-0" />
            )}
            <span className="text-muted-foreground text-sm">@{post.author.username}</span>
            <span className="text-muted-foreground text-sm">·</span>
            <span className="text-muted-foreground text-sm">{formatTimestamp(post.timestamp)}</span>
            {post.author.role === 'owner' && (
              <Badge variant="secondary" className="text-xs">Owner</Badge>
            )}
            {post.author.role === 'admin' && (
              <Badge variant="outline" className="text-xs">Admin</Badge>
            )}
          </div>
          
          <p className="text-sm mb-3 whitespace-pre-wrap">{post.content}</p>
          
          {post.images && post.images.length > 0 && (
            <div className="mb-3">
              <img 
                src={post.images[0]} 
                alt="Post image" 
                className="rounded-2xl max-w-full h-auto max-h-96 object-cover"
              />
            </div>
          )}
          
          <div className="flex items-center justify-between max-w-md">
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                setShowCommentModal(true);
              }}
              className="h-8 px-2 text-muted-foreground hover:text-blue-500 hover:bg-blue-500/10"
            >
              <MessageCircle className="w-4 h-4 mr-1" />
              <span className="text-xs">{post.comments}</span>
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                handlePostAction(post.id, 'repost');
              }}
              className={`h-8 px-2 hover:bg-pink-500/10 ${
                post.isReposted ? 'text-pink-500' : 'text-muted-foreground hover:text-pink-500'
              }`}
            >
              <Repeat2 className="w-4 h-4 mr-1" />
              <span className="text-xs">{post.reposts}</span>
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                handlePostAction(post.id, 'like');
              }}
              className={`h-8 px-2 hover:bg-red-500/10 ${
                post.isLiked ? 'text-red-500' : 'text-muted-foreground hover:text-red-500'
              }`}
            >
              <Heart className={`w-4 h-4 mr-1 ${post.isLiked ? 'fill-current' : ''}`} />
              <span className="text-xs">{post.likes}</span>
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                handleShare();
              }}
              className="h-8 px-2 text-muted-foreground hover:text-blue-500 hover:bg-blue-500/10"
            >
              <Share className="w-4 h-4" />
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                handleSave();
              }}
              className={`h-8 px-2 hover:bg-yellow-500/10 ${
                isSaved ? 'text-yellow-500' : 'text-muted-foreground hover:text-yellow-500'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                setShowMoreOptions(!showMoreOptions);
              }}
              className="h-8 px-2 text-muted-foreground hover:text-gray-500 hover:bg-gray-500/10 relative"
            >
              <MoreHorizontal className="w-4 h-4" />
              {showMoreOptions && (
                <div className="absolute top-full right-0 mt-1 bg-background border border-border rounded-lg shadow-lg py-1 z-10 min-w-[180px]">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleBlock();
                      setShowMoreOptions(false);
                    }}
                    className="w-full px-3 py-2 text-left text-sm hover:bg-muted flex items-center gap-2"
                  >
                    <UserX className="w-4 h-4" />
                    {isBlocked ? 'Unblock' : 'Block'} @{post.author.username}
                  </button>
                  
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleFollow();
                      setShowMoreOptions(false);
                    }}
                    className="w-full px-3 py-2 text-left text-sm hover:bg-muted flex items-center gap-2"
                  >
                    <UserPlus className="w-4 h-4" />
                    {isFollowing ? 'Unfollow' : 'Follow'} @{post.author.username}
                  </button>
                  
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleMute();
                      setShowMoreOptions(false);
                    }}
                    className="w-full px-3 py-2 text-left text-sm hover:bg-muted flex items-center gap-2"
                  >
                    {isMuted ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                    {isMuted ? 'Unmute' : 'Mute'} @{post.author.username}
                  </button>
                  
                  <div className="border-t border-border my-1" />
                  
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleReport();
                      setShowMoreOptions(false);
                    }}
                    className="w-full px-3 py-2 text-left text-sm hover:bg-muted flex items-center gap-2 text-red-500 hover:text-red-600"
                  >
                    <Flag className="w-4 h-4" />
                    Report Post
                  </button>
                </div>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
    
    {/* Modals */}
    {showCommentModal && (
      <CommentModal 
        isOpen={showCommentModal}
        onClose={() => setShowCommentModal(false)}
        post={{
          id: post.id,
          userId: post.author.id,
          content: post.content,
          timestamp: post.timestamp,
          author: {
            id: post.author.id,
            name: post.author.name,
            username: post.author.username,
            avatar: post.author.avatar,
            isVerified: post.author.isVerified
          }
        }}
        onSubmit={handleComment}
      />
    )}
    
    {showPostShareModal && (
      <UniversalShareModal 
        isOpen={showPostShareModal}
        onClose={() => setShowPostShareModal(false)}
        item={post}
        itemType="post"
        title={`Post by ${post.author.name}`}
      />
    )}
  </>
  );
  };

  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title={`${club.name} - Club`}
        description={club.description}
        keywords={`club, community, ${club.category.toLowerCase()}, ${club.tags.join(', ')}`}
        canonical={`${window.location.origin}/club/${club.id}`}
      />
      
      {/* Post Detail View - Inline */}
      {selectedPost && (
        <div className="relative z-30">
          {/* Header */}
          <div className="sticky top-0 z-20 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
            <div className="flex items-center gap-4 p-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedPost(null)}
                className="h-8 w-8 p-0"
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <h2 className="text-lg font-semibold">Post</h2>
            </div>
          </div>
          
          {/* Post Detail Content */}
          <InlinePostDetail
            post={{
              id: selectedPost.id,
              userId: selectedPost.author.id,
              content: selectedPost.content,
              timestamp: selectedPost.timestamp,
              likes: selectedPost.likes,
              comments: selectedPost.comments,
              reposts: selectedPost.reposts,
              shares: 0,
              isLiked: selectedPost.isLiked,
              isReposted: selectedPost.isReposted,
              isSaved: false,
              media: selectedPost.images?.[0]
            }}
            onBack={() => setSelectedPost(null)}
            onLike={() => {
              console.log('❤️ Like post:', selectedPost.id);
              handlePostAction(selectedPost.id, 'like');
            }}
            onRepost={() => {
              console.log('🔁 Repost:', selectedPost.id);
              handlePostAction(selectedPost.id, 'repost');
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
              const commentInput = document.querySelector('textarea[placeholder*="reply"]') as HTMLTextAreaElement;
              if (commentInput) {
                commentInput.value = '';
                commentInput.style.height = 'auto';
              }
            }}
          />
        </div>
      )}

      {/* Main Club Content */}
      <div className={`min-h-screen bg-background ${
        selectedPost ? 'opacity-0 pointer-events-none' : 'opacity-100 pointer-events-auto'
      }`}>
      {/* Header */}
      <div className="sticky top-0 z-20 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="flex items-center gap-4 p-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate(ROUTE_PATHS.CLUBS)}
            className="h-8 w-8 p-0"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          
          <div className="flex-1">
            <h1 className="text-xl font-bold truncate">{club.name}</h1>
            <p className="text-sm text-muted-foreground">
              {formatMemberCount(club.memberCount)} members
            </p>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsNotificationsEnabled(!isNotificationsEnabled)}
            className="h-8 w-8 p-0"
          >
            {isNotificationsEnabled ? (
              <Bell className="h-4 w-4" />
            ) : (
              <BellOff className="h-4 w-4" />
            )}
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0"
          >
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Club Banner & Info */}
      <div className="relative">
        {/* Cover Image */}
        <div className="h-48 bg-gradient-to-r from-blue-500 to-purple-600 relative overflow-hidden">
          <img 
            src={club.coverImage} 
            alt={`${club.name} cover`}
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        </div>
        
        {/* Club Info */}
        <div className="px-4 pb-4">
          <div className="flex flex-col gap-4 -mt-8 relative z-10">
            <div className="flex items-end gap-4">
              <Avatar className="w-20 h-20 border-4 border-background flex-shrink-0">
                <AvatarImage src={club.avatar} />
                <AvatarFallback className="text-2xl font-bold">
                  {club.name.split(' ').map(word => word[0]).join('').slice(0, 2)}
                </AvatarFallback>
              </Avatar>
              
              <div className="flex gap-2 pt-4">
                <Button
                  variant={club.isJoined ? "outline" : "default"}
                  onClick={handleJoinLeave}
                  className="rounded-full"
                >
                  {club.isJoined ? (
                    <>
                      <UserMinus className="w-4 h-4 mr-2" />
                      Leave
                    </>
                  ) : (
                    <>
                      <UserPlus className="w-4 h-4 mr-2" />
                      Join
                    </>
                  )}
                </Button>
                
                <Button
                  variant="outline"
                  onClick={() => setShowShareModal(true)}
                  className="rounded-full"
                  size="icon"
                >
                  <Share className="w-4 h-4" />
                </Button>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-2xl font-bold">{club.name}</h2>
                <div className="flex items-center gap-2 flex-shrink-0">
                  {club.isVerified && (
                    <Crown className="w-5 h-5 text-primary" />
                  )}
                  {club.isPrivate && (
                    <Lock className="w-4 h-4 text-muted-foreground" />
                  )}
                </div>
              </div>
              
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-2">
                <span className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  {formatMemberCount(club.memberCount)} members
                </span>
                <Badge variant="secondary">{club.category}</Badge>
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  Created {formatDate(club.createdDate)}
                </span>
              </div>
            </div>
          </div>
          
          <div className="mt-4">
            <p className="text-sm text-muted-foreground mb-4">{club.description}</p>
            
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              {club.location && (
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {club.location}
                </span>
              )}
              {club.website && (
                <a 
                  href={club.website} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 hover:text-primary transition-colors"
                >
                  <LinkIcon className="w-4 h-4" />
                  Website
                </a>
              )}
              <span className="flex items-center gap-1">
                <Globe className="w-4 h-4" />
                {club.joinPolicy === 'everyone' ? 'Anyone can join' : 
                 club.joinPolicy === 'approval' ? 'Join with approval' : 'Invite only'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="w-full justify-start rounded-none border-b border-border bg-transparent h-auto p-0">
          <TabsTrigger 
            value="top" 
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-3 hover:bg-transparent focus:outline-none focus-visible:ring-0 focus-visible:ring-offset-0"
          >
            Top
          </TabsTrigger>
          <TabsTrigger 
            value="latest" 
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-3 hover:bg-transparent focus:outline-none focus-visible:ring-0 focus-visible:ring-offset-0"
          >
            Latest
          </TabsTrigger>
          <TabsTrigger 
            value="about" 
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-3 hover:bg-transparent focus:outline-none focus-visible:ring-0 focus-visible:ring-offset-0"
          >
            About
          </TabsTrigger>
        </TabsList>

        <TabsContent value="top" className="mt-0">
          <div className="divide-y divide-border">
            {club.topPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="latest" className="mt-0">
          <div className="divide-y divide-border">
            {club.latestPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="about" className="mt-0 p-4">
          <div className="space-y-6">
            {/* Club Rules */}
            <div>
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Club Rules
              </h3>
              <div className="space-y-3">
                {club.rules.map((rule, index) => (
                  <div key={rule.id} className="border border-border rounded-lg p-4">
                    <h4 className="font-medium mb-1">
                      {index + 1}. {rule.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">{rule.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Admins */}
            <div>
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <Crown className="w-5 h-5" />
                Admins
              </h3>
              <div className="space-y-3">
                {club.admins.map((admin) => (
                  <div key={admin.id} className="flex items-center gap-3 p-3 rounded-lg border border-border">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={admin.avatar} />
                      <AvatarFallback>{admin.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{admin.name}</span>
                        {admin.isVerified && (
                          <Crown className="w-4 h-4 text-primary" />
                        )}
                        <Badge variant={admin.role === 'owner' ? 'default' : 'secondary'} className="text-xs">
                          {admin.role === 'owner' ? 'Owner' : 'Admin'}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">@{admin.username}</p>
                      <p className="text-xs text-muted-foreground">
                        Joined {formatDate(admin.joinedDate)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Members */}
            <div>
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <Users className="w-5 h-5" />
                Recent Members
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {club.recentMembers.map((member) => (
                  <div key={member.id} className="flex items-center gap-3 p-3 rounded-lg border border-border">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={member.avatar} />
                      <AvatarFallback>{member.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{member.name}</p>
                      <p className="text-sm text-muted-foreground truncate">@{member.username}</p>
                      <p className="text-xs text-muted-foreground">
                        Joined {formatDate(member.joinedDate)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Club Details */}
            <div>
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Club Details
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Created</span>
                  <span>{formatDate(club.createdDate)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Category</span>
                  <Badge variant="secondary">{club.category}</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Privacy</span>
                  <span className="flex items-center gap-1">
                    {club.isPrivate ? (
                      <>
                        <Lock className="w-4 h-4" />
                        Private
                      </>
                    ) : (
                      <>
                        <Globe className="w-4 h-4" />
                        Public
                      </>
                    )}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Join Policy</span>
                  <span>
                    {club.joinPolicy === 'everyone' ? 'Anyone can join' : 
                     club.joinPolicy === 'approval' ? 'Join with approval' : 'Invite only'}
                  </span>
                </div>
                {club.location && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Location</span>
                    <span>{club.location}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
      
      {/* Universal Share Modal */}
      <UniversalShareModal 
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
        item={club}
        itemType="post"
        title={club.name}
      />
      </div>
    </div>
  );
}