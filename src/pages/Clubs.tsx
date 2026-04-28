import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, 
  Plus, 
  Users, 
  Crown, 
  Lock,
  Globe,
  TrendingUp,
  Star,
  Filter,
  ArrowLeft,
  Settings,
  MoreHorizontal
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { CreateClubModal } from '@/components/CreateClubModal';
import { ManageClubModal } from '@/components/ManageClubModal';
import { SEO } from '@/components/SEO';
import { ROUTE_PATHS } from '@/lib/index';
import { IMAGES } from '@/assets/images';

// Club interface
interface Club {
  id: string;
  name: string;
  description: string;
  category: string;
  memberCount: number;
  isPrivate: boolean;
  requiresApproval: boolean; // New field for approval requirement
  coverImage?: string;
  avatar: string;
  isJoined: boolean;
  isVerified?: boolean;
  ownerId: string; // New field for club owner
  adminIds: string[]; // New field for club admins
  pendingRequests?: string[]; // New field for pending join requests
  reportedPosts?: string[]; // New field for reported posts
  recentMembers: Array<{
    id: string;
    name: string;
    avatar: string;
  }>;
  tags: string[];
  activityLevel: 'high' | 'medium' | 'low';
}

// Mock clubs data - X.com Communities style
const mockClubs: Club[] = [
  {
    id: 'ai-innovators',
    name: 'AI Innovators Hub',
    description: 'Connect with AI researchers, developers, and enthusiasts. Share insights, discuss breakthroughs, and collaborate on cutting-edge projects.',
    category: 'Technology',
    memberCount: 12500,
    isPrivate: false,
    requiresApproval: false,
    avatar: IMAGES.TECH_CLUB_1,
    isJoined: true,
    isVerified: true,
    ownerId: 'current_user', // User owns this club
    adminIds: ['current_user', 'u1'],
    pendingRequests: ['u5', 'u6'],
    reportedPosts: ['post1', 'post2'],
    recentMembers: [
      { id: '1', name: 'Sarah Chen', avatar: '/api/placeholder/32/32' },
      { id: '2', name: 'Alex Kumar', avatar: '/api/placeholder/32/32' },
      { id: '3', name: 'Maria Garcia', avatar: '/api/placeholder/32/32' },
    ],
    tags: ['AI', 'Machine Learning', 'Research'],
    activityLevel: 'high'
  },
  {
    id: 'startup-founders',
    name: 'Startup Founders Network',
    description: 'A community for entrepreneurs and startup founders to share experiences, seek advice, and build connections.',
    category: 'Business',
    memberCount: 8900,
    isPrivate: false,
    requiresApproval: true, // Requires approval to join
    avatar: IMAGES.STARTUP_CLUB_1,
    isJoined: false,
    ownerId: 'u2',
    adminIds: ['u2', 'u3'],
    isVerified: true,
    recentMembers: [
      { id: '4', name: 'John Smith', avatar: '/api/placeholder/32/32' },
      { id: '5', name: 'Lisa Wang', avatar: '/api/placeholder/32/32' },
      { id: '6', name: 'David Brown', avatar: '/api/placeholder/32/32' },
    ],
    tags: ['Startup', 'Entrepreneurship', 'Funding'],
    activityLevel: 'high'
  },
  {
    id: 'design-collective',
    name: 'Design Collective',
    description: 'Creative professionals sharing design inspiration, feedback, and industry insights.',
    category: 'Art',
    memberCount: 15600,
    isPrivate: false,
    requiresApproval: false,
    avatar: IMAGES.DESIGN_CLUB_1,
    isJoined: true,
    ownerId: 'u3',
    adminIds: ['u3', 'u4'],
    recentMembers: [
      { id: '7', name: 'Emma Wilson', avatar: '/api/placeholder/32/32' },
      { id: '8', name: 'Ryan Lee', avatar: '/api/placeholder/32/32' },
      { id: '9', name: 'Sophie Taylor', avatar: '/api/placeholder/32/32' },
    ],
    tags: ['Design', 'UI/UX', 'Creative'],
    activityLevel: 'medium'
  },
  {
    id: 'crypto-traders',
    name: 'Crypto Trading Hub',
    description: 'Discuss cryptocurrency trends, trading strategies, and market analysis.',
    category: 'Finance',
    memberCount: 22100,
    isPrivate: false,
    requiresApproval: true,
    avatar: IMAGES.TECH_CLUB_2,
    isJoined: false,
    ownerId: 'u4',
    adminIds: ['u4'],
    recentMembers: [
      { id: '10', name: 'Mike Johnson', avatar: '/api/placeholder/32/32' },
      { id: '11', name: 'Anna Davis', avatar: '/api/placeholder/32/32' },
      { id: '12', name: 'Tom Wilson', avatar: '/api/placeholder/32/32' },
    ],
    tags: ['Crypto', 'Trading', 'Blockchain'],
    activityLevel: 'high'
  },
  {
    id: 'gaming-legends',
    name: 'Gaming Legends',
    description: 'Gamers unite! Share gameplay, discuss new releases, and find teammates.',
    category: 'Gaming',
    memberCount: 31200,
    isPrivate: false,
    requiresApproval: false,
    avatar: IMAGES.CLUB_COMMUNITY_1,
    isJoined: true,
    ownerId: 'u5',
    adminIds: ['u5', 'u6'],
    recentMembers: [
      { id: '13', name: 'Alex Gamer', avatar: '/api/placeholder/32/32' },
      { id: '14', name: 'Luna Pro', avatar: '/api/placeholder/32/32' },
      { id: '15', name: 'Max Player', avatar: '/api/placeholder/32/32' },
    ],
    tags: ['Gaming', 'Esports', 'Streaming'],
    activityLevel: 'high'
  },
  {
    id: 'fitness-warriors',
    name: 'Fitness Warriors',
    description: 'Motivation, workout tips, and healthy lifestyle discussions.',
    category: 'Sports',
    memberCount: 18700,
    isPrivate: false,
    requiresApproval: false,
    avatar: IMAGES.CLUB_COMMUNITY_2,
    isJoined: false,
    ownerId: 'u6',
    adminIds: ['u6'],
    recentMembers: [
      { id: '16', name: 'Fit Sarah', avatar: '/api/placeholder/32/32' },
      { id: '17', name: 'Strong Mike', avatar: '/api/placeholder/32/32' },
      { id: '18', name: 'Yoga Lisa', avatar: '/api/placeholder/32/32' },
    ],
    tags: ['Fitness', 'Health', 'Motivation'],
    activityLevel: 'medium'
  }
];

const categories = [
  'All',
  'Technology', 
  'Business', 
  'Art', 
  'Gaming', 
  'Sports', 
  'Finance', 
  'Entertainment',
  'Education',
  'Science'
];

export default function Clubs() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showCreateClub, setShowCreateClub] = useState(false);
  const [showManageClub, setShowManageClub] = useState(false);
  
  // Check if user owns any clubs
  const userOwnedClubs = mockClubs.filter(club => club.ownerId === 'current_user');
  const hasOwnedClubs = userOwnedClubs.length > 0;

  // Filter clubs based on search and category
  const filteredClubs = useMemo(() => {
    return mockClubs.filter(club => {
      const matchesSearch = club.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           club.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           club.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesCategory = selectedCategory === 'All' || club.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const formatMemberCount = (count: number) => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    } else if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toString();
  };

  const handleJoinClub = (clubId: string) => {
    const club = mockClubs.find(c => c.id === clubId);
    if (!club) return;
    
    if (club.requiresApproval && !club.isJoined) {
      // Send join request for approval
      console.log('Sending join request for approval to club:', clubId);
      // Add to pending requests (in real app, this would be an API call)
      club.pendingRequests = club.pendingRequests || [];
      if (!club.pendingRequests.includes('current_user')) {
        club.pendingRequests.push('current_user');
      }
      alert('Join request sent! You will be notified when the admin approves your request.');
    } else {
      // Direct join for public clubs
      console.log('Joining club directly:', clubId);
      club.isJoined = !club.isJoined;
      if (club.isJoined) {
        club.memberCount += 1;
      } else {
        club.memberCount -= 1;
      }
    }
  };

  // Handle opening the create club modal
  const handleOpenCreateClub = () => {
    console.log('🎯 Opening Create Club modal...');
    setShowCreateClub(true);
  };
  
  // Handle creating a club with data from the modal
  const handleCreateClub = (clubData: any) => {
    console.log('🎯 Creating club with data:', clubData);
    // Here you would implement the create club logic
    // For now, we'll just add it to the mock data
    mockClubs.unshift(clubData);
    setShowCreateClub(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="Clubs"
        description="Discover and join communities of like-minded people. Connect, share, and grow with AI innovators, entrepreneurs, creators, and more."
        keywords="clubs, communities, networking, AI community, startup community, design community"
        canonical={`${window.location.origin}/clubs`}
      />

      {/* Header */}
      <div className="sticky top-0 z-20 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold">Clubs</h1>
          </div>
          
          <div className="flex items-center gap-2">
            {hasOwnedClubs && (
              <Button
                variant="outline"
                onClick={() => setShowManageClub(true)}
                className="h-8 px-4 rounded-full text-sm font-semibold"
              >
                <Settings className="h-4 w-4 mr-1" />
                Manage Club
              </Button>
            )}
            <Button
              onClick={handleOpenCreateClub}
              className="h-8 px-4 rounded-full text-sm font-semibold"
            >
              <Plus className="h-4 w-4 mr-1" />
              Create Club
            </Button>
          </div>
        </div>

        {/* Search Bar - Always Visible */}
        <div className="px-4 pb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search clubs with name and category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-10 bg-muted/50 border-none rounded-full focus-visible:ring-primary focus-visible:ring-offset-0 focus:outline-none"
            />
            {searchQuery && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSearchQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 h-6 w-6 p-0"
              >
                ×
              </Button>
            )}
          </div>
        </div>

        {/* Category Filters - X.com Style Pills */}
        <div className="px-4 pb-4">
          <div className="flex gap-2 overflow-x-auto" style={{
            scrollbarWidth: 'thin',
            scrollbarColor: 'rgba(156, 163, 175, 0.3) transparent'
          }}>
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="rounded-full whitespace-nowrap text-sm focus:outline-none focus-visible:ring-0 focus-visible:ring-offset-0 hover:no-underline focus:no-underline"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Discover Section */}
      <div className="p-4">
        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Discover Clubs</h2>
          <p className="text-muted-foreground text-sm">
            Find and join clubs that match your interests
          </p>
        </div>

        {/* Clubs Grid */}
        <div className="space-y-4">
          {filteredClubs.map((club) => (
            <div
              key={club.id}
              className="border border-border rounded-2xl p-6 hover:bg-muted/30 transition-colors cursor-pointer"
              onClick={() => navigate(`/club/${club.id}`)}
            >
              <div className="flex items-start gap-4">
                {/* Club Avatar */}
                <Avatar className="w-16 h-16 flex-shrink-0">
                  <AvatarImage src={club.avatar} />
                  <AvatarFallback className="text-lg font-bold">
                    {club.name.split(' ').map(word => word[0]).join('').slice(0, 2)}
                  </AvatarFallback>
                </Avatar>

                {/* Club Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-lg truncate">{club.name}</h3>
                    {club.isVerified && (
                      <Crown className="w-4 h-4 text-primary flex-shrink-0" />
                    )}
                    {club.isPrivate && (
                      <Lock className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                    )}
                  </div>
                  
                  <div className="flex items-center gap-4 mb-2 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {formatMemberCount(club.memberCount)} Members
                    </span>
                    <Badge variant="secondary" className="text-xs">
                      {club.category}
                    </Badge>
                    <div className={`w-2 h-2 rounded-full ${
                      club.activityLevel === 'high' ? 'bg-green-500' : 
                      club.activityLevel === 'medium' ? 'bg-yellow-500' : 'bg-gray-500'
                    }`} />
                  </div>

                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {club.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mb-3">
                    {club.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        #{tag}
                      </Badge>
                    ))}
                  </div>

                  {/* Recent Members */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex -space-x-2">
                        {club.recentMembers.map((member) => (
                          <Avatar key={member.id} className="w-6 h-6 border-2 border-background">
                            <AvatarImage src={member.avatar} />
                            <AvatarFallback className="text-xs">{member.name[0]}</AvatarFallback>
                          </Avatar>
                        ))}
                      </div>
                      <span className="text-xs text-muted-foreground">
                        Recent members
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {club.requiresApproval && (
                        <Lock className="w-3 h-3 text-muted-foreground" />
                      )}
                      <Button
                        variant={club.isJoined ? "outline" : "default"}
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleJoinClub(club.id);
                        }}
                        className="rounded-full text-sm"
                        disabled={club.pendingRequests?.includes('current_user')}
                      >
                        {club.isJoined ? 'Joined' : 
                         club.pendingRequests?.includes('current_user') ? 'Pending' :
                         club.requiresApproval ? 'Request to Join' : 'Join'}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredClubs.length === 0 && (
          <div className="text-center py-12">
            <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No clubs found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search or browse different categories
            </p>
            <Button onClick={handleOpenCreateClub} className="rounded-full">
              <Plus className="h-4 w-4 mr-2" />
              Create a Club
            </Button>
          </div>
        )}
      </div>
      
      {/* Create Club Modal */}
      <CreateClubModal 
        isOpen={showCreateClub}
        onClose={() => setShowCreateClub(false)}
        onCreateClub={handleCreateClub}
      />
      
      {/* Manage Club Modal */}
      <ManageClubModal 
        isOpen={showManageClub}
        onClose={() => setShowManageClub(false)}
        clubs={userOwnedClubs}
      />
    </div>
  );
}