import React, { useState } from 'react';
import { Heart, MessageSquare, Repeat2, Share2, Bookmark } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Post } from '@/lib/index';
import { useAuth } from '@/hooks/useAuth';
import { useUniversalPostActions } from '@/contexts/UniversalPostActionsContext';
import { useReplies } from '@/contexts/ReplyContext';
import { formatCompactNumber } from '@/lib/index';
import { cn } from '@/lib/utils';
import { UniversalShareModal } from './UniversalShareModal';
import { XReplyModal } from './XReplyModal';

interface UniversalPostActionsProps {
  post: Post;
  onComment?: (content?: string) => void;
  showCounts?: boolean;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'minimal';
  className?: string;
}

export function UniversalPostActions({ 
  post, 
  onComment, 
  showCounts = true, 
  size = 'md',
  variant = 'default',
  className
}: UniversalPostActionsProps) {
  const { user } = useAuth();
  const {
    getPostInteraction,
    toggleLike,
    toggleRepost,
    toggleSave,
    isPostLiked,
    isPostReposted,
    isPostSaved
  } = useUniversalPostActions();
  const { getReplyCount, addReply } = useReplies();

  // Get current interaction state
  const interaction = getPostInteraction(post.id);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showReplyModal, setShowReplyModal] = useState(false);

  // Size configurations
  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  };

  const textSizes = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base'
  };

  const buttonClass = variant === 'minimal' 
    ? 'h-8 px-2 hover:bg-muted/50' 
    : 'h-10 px-3 hover:bg-muted/50';

  // Handle like
  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (!user) {
      console.log('❌ User not logged in');
      return;
    }

    console.log('🔄 Universal handleLike clicked:', { 
      postId: post.id, 
      currentState: interaction.isLiked, 
      currentCount: interaction.likesCount 
    });
    
    toggleLike(post.id, interaction.likesCount);
  };

  // Handle repost
  const handleRepost = (e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (!user) {
      console.log('❌ User not logged in');
      return;
    }

    console.log('🔄 Universal handleRepost clicked:', { 
      postId: post.id, 
      currentState: interaction.isReposted, 
      currentCount: interaction.repostsCount 
    });
    
    toggleRepost(post.id, interaction.repostsCount);
  };

  // Handle save
  const handleSave = (e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (!user) {
      console.log('❌ User not logged in');
      return;
    }

    console.log('🔄 Universal handleSave clicked:', { 
      postId: post.id, 
      currentState: interaction.isSaved 
    });
    
    toggleSave(post.id);
  };

  // Handle share
  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowShareModal(true);
  };

  // Handle comment/reply
  const handleComment = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowReplyModal(true);
  };

  return (
    <>
      <div className={cn(
        'flex items-center',
        variant === 'default' ? 'justify-around' : 'gap-4',
        className
      )}>
        {/* Comment/Reply Button */}
        <Button
          variant="ghost"
          size="sm"
          className={cn(buttonClass, 'hover:text-blue-500 hover:bg-blue-500/10')}
          onClick={handleComment}
        >
          <MessageSquare className={cn(iconSizes[size], 'stroke-2')} />
          {showCounts && (
            <span className={textSizes[size]}>
              {formatCompactNumber(getReplyCount(post.id))}
            </span>
          )}
        </Button>

        {/* Repost Button */}
        <Button 
          variant="ghost" 
          size="sm" 
          className={cn(
            buttonClass,
            'hover:text-pink-500 hover:bg-pink-500/10',
            interaction.isReposted ? 'text-pink-500' : ''
          )}
          onClick={handleRepost}
        >
          <Repeat2 className={cn(
            iconSizes[size], 
            interaction.isReposted ? 'text-pink-500' : ''
          )} />
          {showCounts && (
            <span className={cn(textSizes[size], interaction.isReposted ? 'text-pink-500' : '')}>
              {formatCompactNumber(interaction.repostsCount)}
            </span>
          )}
        </Button>

        {/* Like Button */}
        <Button 
          variant="ghost" 
          size="sm" 
          className={cn(
            buttonClass,
            'hover:text-red-500 hover:bg-red-500/10',
            interaction.isLiked ? 'text-red-500' : ''
          )}
          onClick={handleLike}
        >
          <Heart className={cn(
            iconSizes[size], 
            interaction.isLiked ? 'text-red-500 fill-current' : ''
          )} />
          {showCounts && (
            <span className={cn(textSizes[size], interaction.isLiked ? 'text-red-500' : '')}>
              {formatCompactNumber(interaction.likesCount)}
            </span>
          )}
        </Button>

        {/* Share Button */}
        <Button 
          variant="ghost" 
          size="sm" 
          className={cn(buttonClass, 'hover:text-blue-500 hover:bg-blue-500/10')}
          onClick={handleShare}
        >
          <Share2 className={iconSizes[size]} />
          {showCounts && (
            <span className={textSizes[size]}>
              {formatCompactNumber(interaction.sharesCount)}
            </span>
          )}
        </Button>

        {/* Save Button */}
        {variant === 'default' && (
          <Button 
            variant="ghost" 
            size="sm" 
            className={cn(
              buttonClass,
              'hover:text-blue-500 hover:bg-blue-500/10',
              interaction.isSaved ? 'text-blue-500' : ''
            )}
            onClick={handleSave}
          >
            <Bookmark className={cn(
              iconSizes[size], 
              interaction.isSaved ? 'text-blue-500 fill-current' : ''
            )} />
          </Button>
        )}
      </div>
    
      {/* Share Modal */}
      {showShareModal && (
        <UniversalShareModal 
          isOpen={showShareModal}
          onClose={() => setShowShareModal(false)}
          item={post}
          itemType="post"
          title={`Post by ${post.userId}`}
        />
      )}
      
      {/* Reply Modal */}
      <XReplyModal
        isOpen={showReplyModal}
        onClose={() => setShowReplyModal(false)}
        post={post}
        onReplySubmit={(content) => {
          console.log('Reply submitted:', content);
          
          // Add reply to ReplyContext
          const newReply = addReply(post.id, content);
          if (newReply) {
            console.log('✅ Reply added to context:', newReply.id);
            // Call optional callback
            onComment?.(content);
          } else {
            console.error('❌ Failed to add reply');
          }
          
          setShowReplyModal(false);
        }}
      />
    </>
  );
}