import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Hash, Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface TrendingTopicsProps {
  trendingHashtags: string[];
  trendingKeywords: string[];
  onHashtagClick?: (hashtag: string) => void;
  onKeywordClick?: (keyword: string) => void;
}

export function TrendingTopics({ 
  trendingHashtags, 
  trendingKeywords, 
  onHashtagClick, 
  onKeywordClick 
}: TrendingTopicsProps) {
  if (trendingHashtags.length === 0 && trendingKeywords.length === 0) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="fixed right-4 top-24 w-80 z-40 hidden xl:block"
    >
      <Card className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-border/50">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <TrendingUp className="w-5 h-5 text-primary" />
            Trending Now
          </CardTitle>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {/* Trending Hashtags */}
          {trendingHashtags.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Hash className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium text-muted-foreground">Hashtags</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {trendingHashtags.slice(0, 6).map((hashtag, index) => (
                  <motion.div
                    key={hashtag}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onHashtagClick?.(hashtag)}
                      className="h-7 px-2 text-xs hover:bg-primary/10 hover:text-primary hover:border-primary/50"
                    >
                      #{hashtag}
                    </Button>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
          
          {/* Trending Keywords */}
          {trendingKeywords.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Search className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium text-muted-foreground">Keywords</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {trendingKeywords.slice(0, 6).map((keyword, index) => (
                  <motion.div
                    key={keyword}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: (trendingHashtags.length + index) * 0.1 }}
                  >
                    <Badge
                      variant="secondary"
                      className="cursor-pointer hover:bg-secondary/80 transition-colors"
                      onClick={() => onKeywordClick?.(keyword)}
                    >
                      {keyword}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
          
          {/* Trending Stats */}
          <div className="pt-2 border-t border-border/50">
            <p className="text-xs text-muted-foreground">
              Updated every 5 minutes • Based on last 24 hours
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}