/**
 * JD Chase - Platform Constants, Types, and Utilities
 * Current Year: 2026
 */

export const ROUTE_PATHS = {
  HOME: '/', // Main page - AI Network (formerly Marketplace)
  SOCIAL: '/social',
  CLUBS: '/clubs',
  CLUB_DETAIL: '/club/:id',
  AI_NETWORK: '/ai-network', // New AI Network route
  MARKETPLACE: '/marketplace', // Redirect to AI_NETWORK for backward compatibility
  PROFILE: '/profile/:username',
  MESSAGES: '/messages',
  PUBLISH: '/publish',
  TOOL_DETAIL: '/tool/:id',
  SAVED: '/saved',
  SETTINGS: '/settings',
  PREMIUM: '/premium',
  ANALYTICS: '/analytics',
  DASHBOARD: '/dashboard',
  NOTIFICATIONS: '/notifications',
  SEARCH: '/search',
  SEARCH_RESULTS: '/search/results',
  HELP_CENTRE: '/help',
  LOGIN: '/login',
  SIGNUP: '/signup'
} as const;

export type UserType = 'user' | 'company';

export interface User {
  id: string;
  name: string;
  username: string;
  avatar: string;
  banner?: string;
  bio: string;
  birthday?: string;
  type: UserType;
  followers: number;
  following: number;
  isVerified: boolean;
  isPremium?: boolean;
  joinedDate: string;
  location?: string;
  website?: string;
  // Contact information
  email?: string;
  phone?: string;
  allowMessages: boolean;
  // Social features
  isFollowing?: boolean;
  skills?: string[];
  company?: string;
}

export type AIToolCategory = 
  | 'LLM' | 'Computer Vision' | 'Audio' | 'NLP' | 'Code' | 'Automation' 
  | 'Data Analytics' | 'Chatbots' | 'Speech Recognition' | 'Sentiment Analysis'
  | 'Predictive Analytics' | 'RPA' | 'API' | 'Research' | 'Other';

export interface AITool {
  id: string;
  name: string;
  tagline: string;
  description: string;
  technicalSpecs?: string;
  useCases?: string[];
  requirements?: string;
  documentation?: string;
  demoUrl?: string;
  githubUrl?: string;
  price: number | 'free';
  sellerId: string;
  category: AIToolCategory;
  customCategory?: string; // For "Other" category
  rating: number;
  commentsCount: number;
  likesCount: number;
  sharesCount: number;
  tags: string[];
  hashtags: string[];
  type: 'Tools' | 'API Keys';
  imageUrl: string;
  publishedAt: string;
  version: string;
  parameters?: string; // For models like "70B", "8x7B"
  modelSize?: string;
  accuracy?: string;
  performance?: string;
  supportedLanguages?: string[];
  license?: string;
  // Contact information
  contactEmail?: string;
  contactPhone?: string;
  allowMessages: boolean;
  // Collaboration
  collaborators?: string[]; // Array of user IDs
  collaborationRequests?: string[]; // Array of user IDs who requested collaboration
  websiteUrl?: string; // Tool's official website for "Try Now" button
  pricingType?: 'monthly' | 'yearly' | 'one-time'; // Pricing frequency
}

export interface Post {
  id: string;
  userId: string;
  content: string;
  media?: string;
  likes: number;
  comments: number;
  shares: number;
  reposts: number;
  timestamp: string;
  isLiked?: boolean;
  isReposted?: boolean;
  isSaved?: boolean;
  // Repost data
  isRepost?: boolean;
  originalPostId?: string;
  originalUserId?: string;
  hashtags?: string[];
  // Thread support
  isThread?: boolean;
  threadPosts?: string[]; // Array of post IDs in thread
  threadIndex?: number; // Position in thread (0 = main post)
  parentThreadId?: string; // ID of main thread post
  // Comment/Reply support
  isComment?: boolean;
  parentPostId?: string; // Post this is commenting on
  parentCommentId?: string; // Comment this is replying to
  replyLevel?: number; // 0 = comment, 1+ = nested reply
  images?: string[]; // Multiple images
  videos?: string[]; // Multiple videos
  // Reply settings
  replySettings?: {
    permission: 'everyone' | 'following' | 'mentioned' | 'verified';
    canChange: boolean;
  };
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: string;
  status: 'sent' | 'delivered' | 'read';
}

export interface Comment {
  id: string;
  userId: string;
  toolId: string;
  content: string;
  timestamp: string;
  likes: number;
  isLiked?: boolean;
}

// Basic Mock Data for structural integrity
// More comprehensive data resides in src/data/index.ts

export const MOCK_USERS: User[] = [
  {
    id: 'u1',
    name: 'Sarah Chen',
    username: 'sarah_ai',
    avatar: 'https://images.unsplash.com/photo-1764391801025-9cee2194f564?q=80&w=200&h=200&fit=crop',
    bio: 'Building the future of neural architectures. Senior Researcher at JD Chase Labs.',
    type: 'user',
    followers: 12400,
    following: 890,
    isVerified: true,
    joinedDate: '2026-01-12',
    location: 'San Francisco, CA',
    allowMessages: true,
  },
  {
    id: 'c1',
    name: 'NeuralFlow Inc.',
    username: 'neuralflow',
    avatar: 'https://images.unsplash.com/photo-1763739530672-4aadafbd81ff?q=80&w=200&h=200&fit=crop',
    bio: 'Enterprise-grade AI models for the next generation of automation.',
    type: 'company',
    followers: 85000,
    following: 12,
    isVerified: true,
    joinedDate: '2026-02-01',
    location: 'Global',
    allowMessages: true,
  }
];

export const MOCK_AI_TOOLS: AITool[] = [
  {
    id: 't1',
    name: 'GhostCoder Pro',
    tagline: 'Predictive code generation for Rust and Zig.',
    description: 'GhostCoder Pro leverages a custom-tuned 120B parameter model to provide context-aware code completions that are 40% faster than industry standards.',
    price: 4199, // ₹4,199 (converted from $49.99)
    pricingType: 'monthly',
    sellerId: 'c1',
    category: 'Code',
    rating: 4.8,
    commentsCount: 1240,
    likesCount: 2400,
    sharesCount: 180,
    tags: ['coding', 'rust', 'productivity', 'llm'],
    hashtags: ['#Coding', '#Rust', '#AI'],
    type: 'Tools',
    imageUrl: 'https://images.unsplash.com/photo-1660165458059-57cfb6cc87e5?q=80&w=800&auto=format&fit=crop',
    publishedAt: '2026-02-05',
    version: '2.4.0',
    allowMessages: true,
    collaborators: ['u1', 'u2'],
    websiteUrl: 'https://ghostcoder.dev',
  },
  {
    id: 'm1',
    name: 'Titan-V3 Vision Base',
    tagline: 'Foundation vision model with 0.5ms latency.',
    description: 'A raw weights model designed for edge devices. Optimized for real-time object detection and semantic segmentation.',
    price: 'free',
    pricingType: 'one-time',
    sellerId: 'u1',
    category: 'Computer Vision',
    rating: 4.9,
    commentsCount: 856,
    likesCount: 1700,
    sharesCount: 120,
    tags: ['computer-vision', 'open-weights', 'edge-ai'],
    hashtags: ['#ComputerVision', '#EdgeAI', '#OpenSource'],
    type: 'Tools',
    imageUrl: 'https://images.unsplash.com/photo-1737505599159-5ffc1dcbc08f?q=80&w=800&auto=format&fit=crop',
    publishedAt: '2026-02-06',
    version: '1.0.1',
    parameters: '12B',
    allowMessages: true,
    collaborators: ['u3'],
    websiteUrl: 'https://titan-vision.ai',
  },
  {
    id: 't2',
    name: 'Sonic-X v4',
    tagline: 'Hyper-realistic audio synthesis for game engines.',
    description: 'Sonic-X v4 provides low-latency spatial audio generation. Perfect for AAA game development and immersive VR experiences.',
    price: 16750, // ₹16,750 (converted from $199.00)
    pricingType: 'yearly',
    sellerId: 'c1',
    category: 'Audio',
    rating: 4.7,
    commentsCount: 450,
    likesCount: 1200,
    sharesCount: 89,
    tags: ['audio', 'synthesis', 'gamedev', 'spatial'],
    hashtags: ['#AudioAI', '#GameDev', '#SpatialAudio'],
    type: 'API Keys',
    imageUrl: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=800&auto=format&fit=crop',
    publishedAt: '2026-02-03',
    version: '4.0.0',
    allowMessages: true,
    collaborators: ['u4', 'u5'],
    websiteUrl: 'https://sonic-x.audio',
  },
  {
    id: 't3',
    name: 'Visionary Canvas',
    tagline: 'AI-native design tool for professional illustrators.',
    description: 'Combines traditional brush controls with deep latent space manipulation for pixel-perfect AI-guided art creation.',
    price: 1260, // ₹1,260 (converted from $15.00)
    pricingType: 'monthly',
    sellerId: 'u1',
    category: 'Computer Vision',
    rating: 4.5,
    commentsCount: 89,
    likesCount: 89,
    sharesCount: 89,
    tags: ['design', 'art', 'generative', 'creative'],
    hashtags: ['#DigitalArt', '#AIArt', '#CreativeTools'],
    type: 'Tools',
    imageUrl: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?q=80&w=800&auto=format&fit=crop',
    publishedAt: '2026-02-01',
    version: '0.9.5-beta',
    allowMessages: true,
    collaborators: ['u2'],
    websiteUrl: 'https://visionary-canvas.art',
  }
];

export const MOCK_POSTS: Post[] = [
  {
    id: 'p1',
    userId: 'u1',
    content: 'Just pushed a major update to Titan-V3. The latency on mobile GPUs is now under 1ms. Feedback welcome! 🚀 #AI #ComputerVision',
    media: 'https://images.unsplash.com/photo-1749006590324-d6b2e90ab1c0?q=80&w=1200&auto=format&fit=crop',
    likes: 1240,
    comments: 84,
    shares: 230,
    reposts: 156,
    timestamp: '2026-02-06T14:30:00Z',
    isLiked: true,
    isReposted: false,
    hashtags: ['#AI', '#ComputerVision', '#Mobile']
  },
  {
    id: 'p2',
    userId: 'c1',
    content: "We're excited to announce our partnership with JD Chase. All NeuralFlow premium models will now be available exclusively on the AI Network.",
    likes: 4500,
    comments: 120,
    shares: 890,
    reposts: 678,
    timestamp: '2026-02-06T09:00:00Z',
    isReposted: false,
    hashtags: ['#Partnership', '#AINetwork', '#NeuralFlow']
  }
];

// Utility Helpers
export const formatCurrency = (amount: number | 'free'): string => {
  if (amount === 'free') return 'Free';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(amount);
};

export const formatCompactNumber = (num: number): string => {
  return new Intl.NumberFormat('en-US', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(num);
};

export const getRelativeTime = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) return 'just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h`;
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};
