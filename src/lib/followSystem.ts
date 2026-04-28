// User data and follow management system
export interface User {
  id: string;
  name: string;
  username: string;
  bio: string;
  profession: string;
  category: string;
  verified: boolean;
  followers: number;
  following: number;
  posts: number;
  avatar?: string;
  location?: string;
  website?: string;
}

// Diverse user suggestions across different professions and interests
export const SUGGESTED_USERS: User[] = [
  // Tech & AI
  {
    id: 'openai',
    name: 'OpenAI',
    username: 'openai',
    bio: 'Creating safe AGI that benefits all of humanity',
    profession: 'AI Research',
    category: 'Technology',
    verified: true,
    followers: 2500000,
    following: 150,
    posts: 1200,
    location: 'San Francisco, CA'
  },
  {
    id: 'anthropic',
    name: 'Anthropic',
    username: 'anthropic',
    bio: 'AI safety company building reliable, interpretable, and steerable AI systems',
    profession: 'AI Safety',
    category: 'Technology',
    verified: true,
    followers: 850000,
    following: 89,
    posts: 650,
    location: 'San Francisco, CA'
  },
  {
    id: 'huggingface',
    name: 'Hugging Face',
    username: 'huggingface',
    bio: 'The AI community building the future 🤗',
    profession: 'AI Platform',
    category: 'Technology',
    verified: true,
    followers: 1200000,
    following: 2500,
    posts: 3400,
    location: 'New York, NY'
  },
  
  // Business & Entrepreneurship
  {
    id: 'elonmusk',
    name: 'Elon Musk',
    username: 'elonmusk',
    bio: 'CEO of Tesla, SpaceX, and xAI',
    profession: 'Entrepreneur',
    category: 'Business',
    verified: true,
    followers: 150000000,
    following: 420,
    posts: 25000,
    location: 'Austin, TX'
  },
  {
    id: 'sundarpichai',
    name: 'Sundar Pichai',
    username: 'sundarpichai',
    bio: 'CEO of Google and Alphabet',
    profession: 'CEO',
    category: 'Business',
    verified: true,
    followers: 5200000,
    following: 180,
    posts: 890,
    location: 'Mountain View, CA'
  },
  
  // Design & Creativity
  {
    id: 'figma',
    name: 'Figma',
    username: 'figma',
    bio: 'The collaborative interface design tool',
    profession: 'Design Platform',
    category: 'Design',
    verified: true,
    followers: 980000,
    following: 1200,
    posts: 2100,
    location: 'San Francisco, CA'
  },
  {
    id: 'dribbble',
    name: 'Dribbble',
    username: 'dribbble',
    bio: 'Show and tell for designers',
    profession: 'Design Community',
    category: 'Design',
    verified: true,
    followers: 2100000,
    following: 15000,
    posts: 8500,
    location: 'Salem, MA'
  },
  
  // Science & Research
  {
    id: 'nasa',
    name: 'NASA',
    username: 'nasa',
    bio: 'Exploring the universe and our home planet',
    profession: 'Space Agency',
    category: 'Science',
    verified: true,
    followers: 95000000,
    following: 350,
    posts: 12000,
    location: 'Washington, DC'
  },
  {
    id: 'nature',
    name: 'Nature',
    username: 'nature',
    bio: 'The world\'s leading multidisciplinary science journal',
    profession: 'Scientific Journal',
    category: 'Science',
    verified: true,
    followers: 3200000,
    following: 890,
    posts: 15000,
    location: 'London, UK'
  },
  
  // Finance & Crypto
  {
    id: 'coinbase',
    name: 'Coinbase',
    username: 'coinbase',
    bio: 'The most trusted way to buy, sell, and manage crypto',
    profession: 'Crypto Exchange',
    category: 'Finance',
    verified: true,
    followers: 4500000,
    following: 250,
    posts: 3200,
    location: 'San Francisco, CA'
  },
  {
    id: 'bloomberg',
    name: 'Bloomberg',
    username: 'bloomberg',
    bio: 'Global business and financial news',
    profession: 'Financial News',
    category: 'Finance',
    verified: true,
    followers: 8900000,
    following: 1500,
    posts: 45000,
    location: 'New York, NY'
  },
  
  // Education & Learning
  {
    id: 'khanacademy',
    name: 'Khan Academy',
    username: 'khanacademy',
    bio: 'Free world-class education for anyone, anywhere',
    profession: 'Education Platform',
    category: 'Education',
    verified: true,
    followers: 1800000,
    following: 450,
    posts: 2800,
    location: 'Mountain View, CA'
  },
  {
    id: 'coursera',
    name: 'Coursera',
    username: 'coursera',
    bio: 'Online courses from top universities and companies',
    profession: 'Online Learning',
    category: 'Education',
    verified: true,
    followers: 2200000,
    following: 890,
    posts: 4100,
    location: 'Mountain View, CA'
  },
  
  // Health & Wellness
  {
    id: 'who',
    name: 'World Health Organization',
    username: 'who',
    bio: 'The directing and coordinating authority on international health',
    profession: 'Health Organization',
    category: 'Health',
    verified: true,
    followers: 12000000,
    following: 200,
    posts: 8900,
    location: 'Geneva, Switzerland'
  },
  {
    id: 'mayoclinic',
    name: 'Mayo Clinic',
    username: 'mayoclinic',
    bio: 'Top-ranked hospital providing expert health information',
    profession: 'Healthcare',
    category: 'Health',
    verified: true,
    followers: 3400000,
    following: 180,
    posts: 5600,
    location: 'Rochester, MN'
  },
  
  // Entertainment & Media
  {
    id: 'netflix',
    name: 'Netflix',
    username: 'netflix',
    bio: 'Watch TV shows & movies anytime, anywhere',
    profession: 'Streaming Platform',
    category: 'Entertainment',
    verified: true,
    followers: 25000000,
    following: 1200,
    posts: 18000,
    location: 'Los Gatos, CA'
  },
  {
    id: 'spotify',
    name: 'Spotify',
    username: 'spotify',
    bio: 'Music for everyone',
    profession: 'Music Platform',
    category: 'Entertainment',
    verified: true,
    followers: 18000000,
    following: 2500,
    posts: 12000,
    location: 'Stockholm, Sweden'
  }
];

// Follow management
export class FollowManager {
  private static followedUsers = new Set<string>();
  private static followers: { [key: string]: number } = {};
  
  static isFollowing(userId: string): boolean {
    return this.followedUsers.has(userId);
  }
  
  static follow(userId: string): void {
    this.followedUsers.add(userId);
    // Update follower count
    if (!this.followers[userId]) {
      const user = SUGGESTED_USERS.find(u => u.id === userId);
      this.followers[userId] = user ? user.followers : 0;
    }
    this.followers[userId]++;
    console.log(`✅ Followed user: ${userId}`);
  }
  
  static unfollow(userId: string): void {
    this.followedUsers.delete(userId);
    if (this.followers[userId]) {
      this.followers[userId]--;
    }
    console.log(`❌ Unfollowed user: ${userId}`);
  }
  
  static getFollowerCount(userId: string): number {
    return this.followers[userId] || SUGGESTED_USERS.find(u => u.id === userId)?.followers || 0;
  }
  
  static getFollowedUsers(): string[] {
    return Array.from(this.followedUsers);
  }
  
  static getSuggestedUsers(limit: number = 3): User[] {
    // Filter out already followed users
    const unfollowed = SUGGESTED_USERS.filter(user => !this.followedUsers.has(user.id));
    
    // Shuffle and return limited results
    const shuffled = unfollowed.sort(() => Math.random() - 0.5);
    return shuffled.slice(0, limit);
  }
}

// Utility functions
export const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
};

export const getUserById = (id: string): User | undefined => {
  return SUGGESTED_USERS.find(user => user.id === id);
};