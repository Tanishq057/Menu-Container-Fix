import React, { useState, useEffect } from 'react';
import { Bookmark } from 'lucide-react';
import { PostCard, AIToolCard } from '@/components/Cards';
import { useUserInteractions } from '@/contexts/UserInteractionsContext';

export default function Saved() {
  const { getAllSavedItems, getSavedCount } = useUserInteractions();
  const [savedItems, setSavedItems] = useState(getAllSavedItems());
  const [savedCount, setSavedCount] = useState(getSavedCount());

  // Listen for real-time updates
  useEffect(() => {
    const handleInteractionsChange = () => {
      console.log('🔄 Saved page: Updating saved items due to interaction change');
      setSavedItems(getAllSavedItems());
      setSavedCount(getSavedCount());
    };

    // Listen for custom event from UserInteractionsContext
    window.addEventListener('userInteractionsChanged', handleInteractionsChange);

    // Also update on component mount
    handleInteractionsChange();

    return () => {
      window.removeEventListener('userInteractionsChanged', handleInteractionsChange);
    };
  }, [getAllSavedItems, getSavedCount]);

  // Force re-render when component becomes visible (for navigation)
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        console.log('🔄 Saved page: Refreshing on visibility change');
        setSavedItems(getAllSavedItems());
        setSavedCount(getSavedCount());
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [getAllSavedItems, getSavedCount]);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="p-4">
          <h1 className="text-2xl font-bold">Saved ({savedCount})</h1>
          <p className="text-muted-foreground">Posts, tools, and comments you've saved for later</p>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {savedItems.length > 0 ? (
          <div className="space-y-4">
            {savedItems.map((item) => (
              item.itemType === 'post' || item.itemType === 'reply' ? (
                <PostCard key={item.id} post={item} />
              ) : (
                <div key={item.id} className="grid grid-cols-1 gap-4">
                  <AIToolCard tool={item} />
                </div>
              )
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <Bookmark className="w-16 h-16 text-muted-foreground/30 mb-4" />
            <h2 className="text-xl font-semibold mb-2">No saved items yet</h2>
            <p className="text-muted-foreground max-w-md">
              When you save posts, tools, or comments, they'll appear here. Save items by clicking the bookmark icon.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}