import React, { createContext, useContext, useState, useCallback } from 'react';
import { Post, AITool } from '@/lib/index';
import { demoAITools } from '@/data/index';
import { IMAGES } from '@/assets/images';
import { usePostDistribution } from './PostDistributionContext';

interface RefreshContextType {
  // AI tools state
  tools: AITool[];
  setTools: React.Dispatch<React.SetStateAction<AITool[]>>;
  refreshAITools: () => Promise<void>;
  
  // Social feed refresh (now integrated with PostDistributionContext)
  refreshSocialFeed: () => Promise<void>;
  
  // Refresh states
  isSocialRefreshing: boolean;
  isAIRefreshing: boolean;
  postsVersion: number;
}

const RefreshContext = createContext<RefreshContextType | undefined>(undefined);

export function RefreshProvider({ children }: { children: React.ReactNode }) {
  const [tools, setTools] = useState<AITool[]>(demoAITools);
  const [isSocialRefreshing, setIsSocialRefreshing] = useState(false);
  const [isAIRefreshing, setIsAIRefreshing] = useState(false);
  const [postsVersion, setPostsVersion] = useState(0);

  const refreshSocialFeed = useCallback(async () => {
    setIsSocialRefreshing(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Create realistic new posts from our demo users
    const refreshPosts = [
      {
        id: `refresh-${Date.now()}-1`,
        userId: 'u10',
        content: `🔥 BREAKING: Just discovered a critical bias in GPT-4's medical recommendations. Our EthicsGuard AI caught it in real-time during a clinical trial.\\n\\nThis is exactly why we need continuous AI monitoring in healthcare. Lives depend on it. Thread below 🧵\\n\\n#AIEthics #HealthcareAI #Bias`,
        likes: Math.floor(Math.random() * 1000) + 800,  // Higher engagement for visibility
        comments: Math.floor(Math.random() * 100) + 50,
        shares: Math.floor(Math.random() * 200) + 100,
        reposts: Math.floor(Math.random() * 150) + 75,
        timestamp: new Date().toISOString(),
        hashtags: ['#AIEthics', '#HealthcareAI', '#Bias'],
        isLiked: false,
        isReposted: false
      },
      {
        id: `refresh-${Date.now()}-2`,
        userId: 'u11',
        content: `🎤 VoiceFlow Pro update is LIVE! \\n\\n✨ Sub-100ms latency (down from 200ms)\\n✨ Memory that persists across sessions\\n✨ Emotional tone detection\\n✨ 40+ languages supported\\n\\nOpen source release in 3 days. Who's ready to build the future of voice AI? 🚀`,
        likes: Math.floor(Math.random() * 1200) + 1000,  // Higher engagement for visibility
        comments: Math.floor(Math.random() * 120) + 80,
        shares: Math.floor(Math.random() * 250) + 150,
        reposts: Math.floor(Math.random() * 200) + 100,
        timestamp: new Date().toISOString(),
        hashtags: ['#VoiceAI', '#OpenSource', '#RealTime'],
        isLiked: false,
        isReposted: false
      },
      {
        id: `refresh-${Date.now()}-3`,
        userId: 'c10',
        content: `🧠 QUANTUM BREAKTHROUGH ALERT \\n\\nOur QuantumNet just solved the traveling salesman problem for 10,000 cities in 0.3 seconds. Classical computers would need centuries.\\n\\nQuantum + AI = The future is here. Paper publishing in Nature next week. 💥\\n\\n#QuantumAI #Breakthrough #Research`,
        likes: Math.floor(Math.random() * 1500) + 1200,  // Highest engagement for visibility
        comments: Math.floor(Math.random() * 150) + 100,
        shares: Math.floor(Math.random() * 400) + 200,
        reposts: Math.floor(Math.random() * 300) + 150,
        timestamp: new Date().toISOString(),
        hashtags: ['#QuantumAI', '#Breakthrough', '#Research'],
        isLiked: false,
        isReposted: false
      }
    ];
    
    // Randomly select 1-2 posts to add
    const newPosts = refreshPosts.slice(0, Math.floor(Math.random() * 2) + 1);
    
    // Dispatch event to notify PostDistributionContext
    window.dispatchEvent(new CustomEvent('refreshPosts', { 
      detail: { newPosts } 
    }));
    
    setPostsVersion(prev => prev + 1);
    console.log('🔄 RefreshContext: Dispatched refresh event with', newPosts.length, 'new posts');
    
    setIsSocialRefreshing(false);
  }, []);

  const refreshAITools = useCallback(async () => {
    setIsAIRefreshing(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Create new AI tools
    const refreshTools: AITool[] = [
      {
        id: `refresh-tool-${Date.now()}-1`,
        name: 'BiasDetector Pro',
        tagline: 'Advanced bias detection with explainable results.',
        description: 'Next-generation bias detection system that not only identifies bias but explains the root cause and suggests fixes. Perfect for healthcare and financial AI applications.',
        category: 'Data Analytics',
        type: 'API Keys',
        price: 'free',
        sellerId: 'u10',
        rating: 4.8,
        commentsCount: Math.floor(Math.random() * 50) + 20,
        likesCount: Math.floor(Math.random() * 200) + 100,
        sharesCount: Math.floor(Math.random() * 50) + 10,
        tags: ['Bias Detection', 'Ethics', 'Explainable AI', 'Healthcare'],
        hashtags: ['#BiasDetection', '#Ethics'],
        imageUrl: IMAGES.HERO_BG_1,
        publishedAt: new Date().toISOString().split('T')[0],
        version: '1.0.0',
        parameters: 'Cloud-based',
        allowMessages: true
      },
      {
        id: `refresh-tool-${Date.now()}-2`,
        name: 'QuantumOptimizer',
        tagline: 'Quantum-powered optimization for impossible problems.',
        description: 'Leverage quantum computing to solve optimization problems that are impossible for classical computers. Perfect for logistics, finance, and drug discovery.',
        category: 'Research',
        type: 'Tools',
        price: 999,
        sellerId: 'c10',
        rating: 4.9,
        commentsCount: Math.floor(Math.random() * 30) + 10,
        likesCount: Math.floor(Math.random() * 150) + 50,
        sharesCount: Math.floor(Math.random() * 30) + 5,
        tags: ['Quantum Computing', 'Optimization', 'Enterprise', 'Research'],
        hashtags: ['#QuantumAI', '#Research'],
        imageUrl: IMAGES.HERO_BG_2,
        publishedAt: new Date().toISOString().split('T')[0],
        version: '2.0.0',
        parameters: 'Quantum-Classical Hybrid',
        allowMessages: true
      }
    ];
    
    // Randomly select 1 tool to add
    const newTools = refreshTools.slice(0, 1);
    setTools(prev => [...newTools, ...prev]);
    
    setIsAIRefreshing(false);
  }, []);

  return (
    <RefreshContext.Provider value={{
      tools,
      setTools,
      refreshAITools,
      refreshSocialFeed,
      isSocialRefreshing,
      isAIRefreshing,
      postsVersion
    }}>
      {children}
    </RefreshContext.Provider>
  );
}

export function useRefresh() {
  const context = useContext(RefreshContext);
  if (context === undefined) {
    throw new Error('useRefresh must be used within a RefreshProvider');
  }
  return context;
}