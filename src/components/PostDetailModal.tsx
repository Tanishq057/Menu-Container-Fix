import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { X, ArrowLeft, MessageSquare, Repeat2, Heart, Share, Bookmark, MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { useAuth } from '@/hooks/useAuth';
import { Post } from '@/lib/index';
import { formatCompactNumber, getRelativeTime } from '@/lib/index';
import { demoUsers } from '@/data/index';

interface PostDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  post: Post;
  onLike: () => void;
  onRepost: () => void;
  onShare: () => void;
  onComment: (content: string) => void;
}

export function PostDetailModal({ 
  isOpen, 
  onClose, 
  post, 
  onLike, 
  onRepost, 
  onShare, 
  onComment 
}: PostDetailModalProps) {
  const { user } = useAuth();
  const [comment, setComment] = useState('');
  const [showComments, setShowComments] = useState(true);
  const author = demoUsers.find(u => u.id === post.userId);

  const handleSubmit = () => {
    if (comment.trim()) {
      onComment(comment.trim());
      setComment('');
    }
  };

  // Sample comments for demo
  const sampleComments = [
    {
      id: '1',
      userName: 'Alex Rivera',
      userAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&h=100&fit=crop',
      content: 'This is really insightful! Thanks for sharing.',
      timestamp: '2h',
      likes: 12,
      replies: 2
    },
    {
      id: '2',
      userName: 'Sarah Chen',
      userAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?q=80&w=100&h=100&fit=crop',
      content: 'Great point about the AI Network trends. Looking forward to more updates.',
      timestamp: '4h',
      likes: 8,
      replies: 1
    }
  ];

  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-[10001] bg-background backdrop-blur-sm">
      <div className="flex h-full">
        {/* Main Content */}
        <div className="flex-1 flex flex-col max-w-2xl mx-auto border-x border-border">
          {/* Header */}
          <div className="flex items-center gap-4 p-4 border-b border-border">
            <button
              onClick={onClose}
              className="p-2 hover:bg-accent rounded-full transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-xl font-bold">Post</h1>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto">
            {/* Post Detail */}
            <div className="p-4 border-b border-border">
              <div className="flex gap-3 mb-4">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={author?.avatar} />
                  <AvatarFallback>{author?.name?.charAt(0) || 'U'}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-lg">{author?.name}</span>
                    <span className="text-muted-foreground">@{author?.username}</span>
                  </div>
                  <Button variant="outline" size="sm" className="rounded-full">
                    Subscribe
                  </Button>
                </div>
                <button className="p-2 hover:bg-accent rounded-full transition-colors">
                  <MoreHorizontal className="w-5 h-5" />
                </button>
              </div>

              <div className="mb-4">
                <p className="text-xl leading-relaxed mb-4">{post.content}</p>
                {post.media && (
                  <div className="rounded-2xl overflow-hidden mb-4">
                    <img 
                      src={post.media} 
                      alt="Post content" 
                      className="w-full max-h-96 object-cover"
                    />
                  </div>
                )}
              </div>

              {/* Timestamp and Views */}
              <div className="flex items-center gap-4 text-muted-foreground text-sm mb-4 pb-4 border-b border-border">
                <span>{new Date(post.timestamp).toLocaleString()}</span>
                <span>•</span>
                <span>{formatCompactNumber(Math.floor(Math.random() * 100000 + 10000))} Views</span>
              </div>

              {/* Engagement Stats */}
              <div className="flex items-center gap-6 text-sm mb-4 pb-4 border-b border-border">
                <span><strong>{formatCompactNumber(post.comments)}</strong> Comments</span>
                <span><strong>{formatCompactNumber(post.reposts)}</strong> Reposts</span>
                <span><strong>{formatCompactNumber(post.likes)}</strong> Likes</span>
                <span><strong>{formatCompactNumber(Math.floor(Math.random() * 1000))}</strong> Bookmarks</span>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-around py-2 mb-4 border-b border-border">
                <button 
                  onClick={() => setShowComments(!showComments)}
                  className="flex items-center gap-2 p-3 hover:bg-accent rounded-full transition-colors text-muted-foreground hover:text-blue-500"
                >
                  <MessageSquare className="w-5 h-5" />
                </button>
                <button 
                  onClick={onRepost}
                  className={`flex items-center gap-2 p-3 hover:bg-accent rounded-full transition-colors ${
                    post.isReposted ? 'text-pink-500' : 'text-muted-foreground hover:text-green-500'
                  }`}
                >
                  <Repeat2 className="w-5 h-5" />
                </button>
                <button 
                  onClick={onLike}
                  className={`flex items-center gap-2 p-3 hover:bg-accent rounded-full transition-colors ${
                    post.isLiked ? 'text-red-500' : 'text-muted-foreground hover:text-red-500'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${post.isLiked ? 'fill-current' : ''}`} />
                </button>
                <button className="flex items-center gap-2 p-3 hover:bg-accent rounded-full transition-colors text-muted-foreground hover:text-blue-500">
                  <Bookmark className="w-5 h-5" />
                </button>
                <button 
                  onClick={onShare}
                  className="flex items-center gap-2 p-3 hover:bg-accent rounded-full transition-colors text-muted-foreground hover:text-blue-500"
                >
                  <Share className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Reply Section */}
            <div className="p-4 border-b border-border">
              <div className="flex gap-3">
                <Avatar className="w-10 h-10">
                  <AvatarImage src={user?.avatar} />
                  <AvatarFallback>{user?.name?.charAt(0) || 'U'}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <Textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Post your reply"
                    className="min-h-[60px] border-none p-0 text-lg placeholder:text-muted-foreground resize-none focus-visible:ring-0"
                  />
                  <div className="flex justify-end mt-2">
                    <Button 
                      onClick={handleSubmit}
                      disabled={!comment.trim()}
                      className="px-6 rounded-full"
                    >
                      Reply
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Comments */}
            {showComments && (
              <div className="divide-y divide-border">
                {sampleComments.map((commentItem) => (
                  <div key={commentItem.id} className="p-4 hover:bg-accent/50 transition-colors">
                    <div className="flex gap-3">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={commentItem.userAvatar} />
                        <AvatarFallback>{commentItem.userName.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold">{commentItem.userName}</span>
                          <span className="text-muted-foreground">@{commentItem.userName.toLowerCase().replace(' ', '_')}</span>
                          <span className="text-muted-foreground">•</span>
                          <span className="text-muted-foreground text-sm">{commentItem.timestamp}</span>
                        </div>
                        <p className="mb-2">{commentItem.content}</p>
                        <div className="flex items-center gap-6 text-muted-foreground">
                          <button className="flex items-center gap-1 hover:text-blue-500 transition-colors">
                            <MessageSquare className="w-4 h-4" />
                            <span className="text-xs">{commentItem.replies}</span>
                          </button>
                          <button className="flex items-center gap-1 hover:text-red-500 transition-colors">
                            <Heart className="w-4 h-4" />
                            <span className="text-xs">{commentItem.likes}</span>
                          </button>
                          <button className="flex items-center gap-1 hover:text-blue-500 transition-colors">
                            <Share className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}