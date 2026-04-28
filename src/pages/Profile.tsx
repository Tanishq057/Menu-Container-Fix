import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Link as LinkIcon,
  Calendar,
  CheckCircle2,
  Edit3,
  Mail,
  Plus,
  MoreHorizontal,
  Grid,
  MessageSquare,
  Layers,
  Heart,
  Repeat2,
  Share2,
  ExternalLink,
  ArrowLeft,
  Users,
  Crown,
  Shield,
  Bookmark
} from 'lucide-react';
import { 
  User, 
  AITool, 
  Post, 
  formatCompactNumber, 
  getRelativeTime,
  ROUTE_PATHS 
} from '@/lib/index';
import { demoUsers, demoAITools, demoPosts } from '@/data/index';
import { AIToolCard, PostCard } from '@/components/Cards';
import { EditProfile } from '@/components/EditProfile';
import { UniversalShareModal } from '@/components/UniversalShareModal';
import { useAuth } from '@/hooks/useAuth';
import { useUserInteractions } from '@/contexts/UserInteractionsContext';
import { usePostDistribution } from '@/contexts/PostDistributionContext';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

import { IMAGES } from '@/assets/images';

export default function Profile() {
  const { username } = useParams<{ username: string }>();
  const navigate = useNavigate();
  const { user: currentUser, isOwner, updateProfile } = useAuth();
  const {
    getAllLikedItems,
    getAllSavedItems,
    getAllRepostedItems,
    getSavedCount
  } = useUserInteractions();
  
  // Local state for real-time updates
  const [likedItems, setLikedItems] = useState(getAllLikedItems());
  const [savedItems, setSavedItems] = useState(getAllSavedItems());
  const [repostedItems, setRepostedItems] = useState(getAllRepostedItems());
  const { posts } = usePostDistribution();
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showProfileOptions, setShowProfileOptions] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);
  const [followersCount, setFollowersCount] = useState(0);
  
  // Handle share profile functionality
  const handleShareProfile = async () => {
    const profileUrl = `${window.location.origin}/profile/${profileUser?.username}`;
    const shareData = {
      title: `${profileUser?.name} - JD Chase Profile`,
      text: `Check out ${profileUser?.name}'s profile on JD Chase`,
      url: profileUrl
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
        await navigator.clipboard.writeText(profileUrl);
        alert('Profile link copied to clipboard!');
      } catch (error) {
        console.error('Failed to copy link');
      }
    }
    setShowProfileOptions(false);
  };
  
  // Close dropdown when clicking outside
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  // Listen for real-time interaction updates
  useEffect(() => {
    const handleInteractionsChange = () => {
      console.log('🔄 Profile: Updating interactions due to change');
      setLikedItems(getAllLikedItems());
      setSavedItems(getAllSavedItems());
      setRepostedItems(getAllRepostedItems());
    };

    // Listen for custom event from UserInteractionsContext
    window.addEventListener('userInteractionsChanged', handleInteractionsChange);
    
    // Initial load
    handleInteractionsChange();

    return () => {
      window.removeEventListener('userInteractionsChanged', handleInteractionsChange);
    };
  }, [getAllLikedItems, getAllSavedItems, getAllRepostedItems]);
  
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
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
  
  // Handle follow functionality
  const handleFollow = () => {
    setIsFollowing(!isFollowing);
    setFollowersCount(prev => isFollowing ? prev - 1 : prev + 1);
    
    if (!isFollowing) {
      // Show follow notification
      alert(`You are now following ${profileUser?.name}`);
      // In a real app, you would send a notification to the other user
      console.log(`${currentUser?.name} started following ${profileUser?.name}`);
    } else {
      alert(`You unfollowed ${profileUser?.name}`);
    }
  };
  
  const profileUser = useMemo(() => 
    demoUsers.find(u => u.username === username) || (currentUser?.username === username ? currentUser : null)
  , [username, currentUser]);

  const userTools = useMemo(() => 
    demoAITools.filter(t => t.sellerId === profileUser?.id)
  , [profileUser]);

  const userPosts = useMemo(() => 
    posts.filter(p => p.userId === profileUser?.id)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
  , [profileUser, posts]);
  
  // Initialize followers count when profileUser is available
  useEffect(() => {
    if (profileUser) {
      setFollowersCount(profileUser.followers || 0);
    }
  }, [profileUser]);

  if (!profileUser) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <h2 className="text-2xl font-bold mb-2">User not found</h2>
        <p className="text-muted-foreground mb-6">The account @{username} does not exist in the JD Chase network.</p>
        <Button onClick={() => navigate(ROUTE_PATHS.HOME)}>Return Home</Button>
      </div>
    );
  }

  const isMe = isOwner(profileUser.id);

  return (
    <div className="max-w-[1400px] mx-auto w-full px-4 sm:px-6 lg:px-8">
      {/* Back Button */}
      <div className="sticky top-0 z-20 bg-background/80 backdrop-blur-sm border-b border-border/50 px-4 py-3 mb-4">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Back</span>
        </button>
      </div>
      
      {/* Cover Image */}
      <div className="relative h-48 md:h-64 w-full bg-gradient-to-r from-primary/20 via-primary/10 to-accent/20 overflow-hidden">
        <img 
          src={IMAGES.HERO_BG_4} 
          className="w-full h-full object-cover opacity-40 mix-blend-overlay"
          alt="Profile Cover"
        />
      </div>

      {/* Profile Header */}
      <div className="px-4 md:px-6 -mt-16 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="relative">
            <Avatar className="w-32 h-32 md:w-40 md:h-40 border-4 border-background shadow-xl rounded-2xl">
              <AvatarImage src={profileUser.avatar} className="object-cover" />
              <AvatarFallback className="text-3xl">{profileUser.name.charAt(0)}</AvatarFallback>
            </Avatar>
            {profileUser.isVerified && (
              <div className="absolute bottom-2 right-2 bg-background rounded-full p-1">
                <CheckCircle2 className="w-6 h-6 text-primary fill-primary/10" />
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-3 pb-2">
            {isMe ? (
              <Button 
                variant="outline" 
                className="rounded-full gap-2"
                onClick={() => setShowEditProfile(true)}
              >
                <Edit3 className="w-4 h-4" /> Edit Profile
              </Button>
            ) : (
              <>
                <Button 
                  className={`rounded-full px-6 font-semibold ${
                    isFollowing ? 'bg-muted text-foreground hover:bg-destructive hover:text-destructive-foreground' : ''
                  }`}
                  variant={isFollowing ? 'outline' : 'default'}
                  onClick={handleFollow}
                >
                  {isFollowing ? 'Following' : 'Follow'}
                </Button>
                <Button variant="outline" className="rounded-full" onClick={() => navigate(ROUTE_PATHS.MESSAGES)}>
                  <Mail className="w-4 h-4 mr-2" /> Message
                </Button>
              </>
            )}
            <div className="relative" ref={dropdownRef}>
              <Button 
                variant="outline" 
                size="icon" 
                className="rounded-full"
                onClick={() => setShowProfileOptions(!showProfileOptions)}
              >
                <MoreHorizontal className="w-4 h-4" />
              </Button>
              
              {/* Profile Options Dropdown */}
              {showProfileOptions && (
                <div className="absolute top-12 right-0 z-50 bg-background border border-border rounded-lg shadow-lg py-2 min-w-48">
                  <button
                    onClick={() => {
                      setShowShareModal(true);
                      setShowProfileOptions(false);
                    }}
                    className="w-full px-4 py-2 text-left hover:bg-muted transition-colors flex items-center gap-2"
                  >
                    <Share2 className="w-4 h-4" />
                    Share Profile
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Profile Info */}
        <div className="mt-4 space-y-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2">
              {profileUser.name}
              {profileUser.type === 'company' && <Badge variant="secondary" className="text-[10px] uppercase tracking-wider">Organization</Badge>}
            </h1>
            <p className="text-muted-foreground">@{profileUser.username}</p>
          </div>

          <p className="text-foreground/90 max-w-2xl leading-relaxed">
            {profileUser.bio}
          </p>

          <div className="flex flex-wrap gap-y-2 gap-x-6 text-sm text-muted-foreground">
            {profileUser.location && (
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4" /> {profileUser.location}
              </span>
            )}
            {profileUser.website && (
              <a 
                href={profileUser.website} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-1.5 text-primary hover:underline"
              >
                <LinkIcon className="w-4 h-4" /> {profileUser.website.replace(/(https?:\/\/)/, '')}
              </a>
            )}
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" /> Joined {getRelativeTime(profileUser.joinedDate)}
            </span>
          </div>

          <div className="flex gap-6 py-2 border-b border-border">
            <div className="flex gap-1.5">
              <span className="font-bold">{formatCompactNumber(profileUser.followers)}</span>
              <span className="text-muted-foreground">Followers</span>
            </div>
            <div className="flex gap-1.5">
              <span className="font-bold">{formatCompactNumber(profileUser.following)}</span>
              <span className="text-muted-foreground">Following</span>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Content Tabs */}
      <div className="mt-2">
        <Tabs defaultValue="posts" className="w-full">
          <TabsList className="w-full justify-start rounded-none border-b bg-transparent h-auto p-0 overflow-x-auto">
            <TabsTrigger 
              value="posts" 
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-3 md:px-6 py-4 flex-shrink-0"
            >
              <MessageSquare className="w-4 h-4 mr-1 md:mr-2" /> 
              <span className="text-sm md:text-base">Posts</span>
            </TabsTrigger>
            <TabsTrigger 
              value="tools" 
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-3 md:px-6 py-4 flex-shrink-0"
            >
              <Layers className="w-4 h-4 mr-1 md:mr-2" /> 
              <span className="text-sm md:text-base">AI Tools</span>
            </TabsTrigger>
            <TabsTrigger 
              value="reposts" 
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-3 md:px-6 py-4 flex-shrink-0"
            >
              <Repeat2 className="w-4 h-4 mr-1 md:mr-2" /> 
              <span className="text-sm md:text-base">Reposts</span>
            </TabsTrigger>
            <TabsTrigger 
              value="likes" 
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-3 md:px-6 py-4 flex-shrink-0"
            >
              <Heart className="w-4 h-4 mr-1 md:mr-2" /> 
              <span className="text-sm md:text-base">Likes</span>
            </TabsTrigger>
            <TabsTrigger 
              value="saved" 
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-3 md:px-6 py-4 flex-shrink-0"
            >
              <Bookmark className="w-4 h-4 mr-1 md:mr-2" /> 
              <span className="text-sm md:text-base">Saved</span>
            </TabsTrigger>
            <TabsTrigger 
              value="clubs" 
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-3 md:px-6 py-4 flex-shrink-0"
            >
              <Users className="w-4 h-4 mr-1 md:mr-2" /> 
              <span className="text-sm md:text-base">Clubs</span>
            </TabsTrigger>
          </TabsList>

          <div className="py-6 px-4 md:px-0">
            <TabsContent value="posts" className="m-0">
              <div className="space-y-4 max-w-2xl">
                {userPosts.length > 0 ? (
                  userPosts.map(post => (
                    <PostCard key={post.id} post={post} />
                  ))
                ) : (
                  <div className="py-12 text-center border rounded-xl bg-muted/20">
                    <MessageSquare className="w-12 h-12 mx-auto mb-4 text-muted-foreground/30" />
                    <p className="text-muted-foreground">No posts yet.</p>
                    {isMe && <Button variant="link" onClick={() => navigate(ROUTE_PATHS.SOCIAL)}>Create your first post</Button>}
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="tools" className="m-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {userTools.length > 0 ? (
                  userTools.map(tool => (
                    <AIToolCard key={tool.id} tool={tool} />
                  ))
                ) : (
                  <div className="col-span-full py-12 text-center border rounded-xl bg-muted/20">
                    <Plus className="w-12 h-12 mx-auto mb-4 text-muted-foreground/30" />
                    <p className="text-muted-foreground">No AI tools published yet.</p>
                    {isMe && <Button variant="link" onClick={() => navigate(ROUTE_PATHS.PUBLISH)}>Publish your first tool</Button>}
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="reposts" className="m-0">
              <div className="space-y-4">
                {repostedItems.map(item => (
                  item.itemType === 'post' ? (
                    <PostCard key={item.id} post={item} />
                  ) : (
                    <AIToolCard key={item.id} tool={item} />
                  )
                ))}
                {repostedItems.length === 0 && (
                  <div className="py-12 text-center border rounded-xl bg-muted/20">
                    <Repeat2 className="w-12 h-12 mx-auto mb-4 text-muted-foreground/30" />
                    <p className="text-muted-foreground">No reposts yet.</p>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="likes" className="m-0">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Liked Items</h3>
                <div className="space-y-4">
                  {likedItems.map(item => (
                    item.itemType === 'post' ? (
                      <PostCard key={item.id} post={item} />
                    ) : (
                      <div key={item.id} className="grid grid-cols-1 gap-4">
                        <AIToolCard tool={item} />
                      </div>
                    )
                  ))}
                  {likedItems.length === 0 && (
                    <div className="py-12 text-center border rounded-xl bg-muted/20">
                      <Heart className="w-12 h-12 mx-auto mb-4 text-muted-foreground/30" />
                      <p className="text-muted-foreground">No liked items yet.</p>
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="saved" className="m-0">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Saved Items</h3>
                <div className="space-y-4">
                  {savedItems.map(item => (
                    item.itemType === 'post' ? (
                      <PostCard key={item.id} post={item} />
                    ) : (
                      <div key={item.id} className="grid grid-cols-1 gap-4">
                        <AIToolCard tool={item} />
                      </div>
                    )
                  ))}
                  {savedItems.length === 0 && (
                    <div className="py-12 text-center border rounded-xl bg-muted/20">
                      <Bookmark className="w-12 h-12 mx-auto mb-4 text-muted-foreground/30" />
                      <p className="text-muted-foreground">No saved items yet.</p>
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="clubs" className="m-0">
              <div className="space-y-4 max-w-2xl">
                {/* Mock user clubs data */}
                {[
                  {
                    id: 'ai-innovators',
                    name: 'AI Innovators Hub',
                    description: 'Connect with AI researchers, developers, and enthusiasts.',
                    category: 'Technology',
                    memberCount: 12500,
                    avatar: IMAGES.TECH_CLUB_1,
                    userRole: 'admin',
                    isVerified: true
                  },
                  {
                    id: 'startup-founders',
                    name: 'Startup Founders Network',
                    description: 'A community for entrepreneurs and startup founders.',
                    category: 'Business',
                    memberCount: 8900,
                    avatar: IMAGES.STARTUP_CLUB_1,
                    userRole: 'member',
                    isVerified: true
                  },
                  {
                    id: 'design-collective',
                    name: 'Design Collective',
                    description: 'Creative professionals sharing design inspiration.',
                    category: 'Art',
                    memberCount: 15600,
                    avatar: IMAGES.DESIGN_CLUB_1,
                    userRole: 'member',
                    isVerified: false
                  }
                ].map((club) => (
                  <div
                    key={club.id}
                    className="border border-border rounded-2xl p-4 hover:bg-muted/30 transition-colors cursor-pointer"
                    onClick={() => navigate(`/club/${club.id}`)}
                  >
                    <div className="flex items-start gap-4">
                      {/* Club Avatar */}
                      <Avatar className="w-12 h-12 flex-shrink-0">
                        <AvatarImage src={club.avatar} />
                        <AvatarFallback className="text-sm font-bold">
                          {club.name.split(' ').map(word => word[0]).join('').slice(0, 2)}
                        </AvatarFallback>
                      </Avatar>

                      {/* Club Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-bold text-base truncate">{club.name}</h3>
                          {club.isVerified && (
                            <Crown className="w-4 h-4 text-primary flex-shrink-0" />
                          )}
                          <Badge 
                            variant={club.userRole === 'admin' ? 'default' : 'secondary'} 
                            className="text-xs flex-shrink-0"
                          >
                            {club.userRole === 'admin' ? (
                              <>
                                <Shield className="w-3 h-3 mr-1" />
                                Admin
                              </>
                            ) : (
                              'Member'
                            )}
                          </Badge>
                        </div>
                        
                        <div className="flex items-center gap-3 mb-2 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            {club.memberCount >= 1000 ? `${(club.memberCount / 1000).toFixed(1)}K` : club.memberCount} Members
                          </span>
                          <Badge variant="outline" className="text-xs">
                            {club.category}
                          </Badge>
                        </div>

                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {club.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
                
                {/* Empty state if no clubs */}
                {false && (
                  <div className="py-12 text-center border rounded-xl bg-muted/20">
                    <Users className="w-12 h-12 mx-auto mb-4 text-muted-foreground/30" />
                    <p className="text-muted-foreground mb-2">No clubs joined yet.</p>
                    <Button 
                      variant="outline" 
                      onClick={() => navigate('/clubs')}
                      className="rounded-full"
                    >
                      Discover Clubs
                    </Button>
                  </div>
                )}
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>
      
      {/* Edit Profile Modal */}
      <EditProfile 
        isOpen={showEditProfile} 
        onClose={() => setShowEditProfile(false)} 
      />
      
      {/* Share Profile Modal */}
      <UniversalShareModal 
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
        item={profileUser}
        itemType="post"
        title={`${profileUser?.name} - JD Chase Profile`}
      />
    </div>
  );
}
