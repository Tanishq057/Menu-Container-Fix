import React, { useState, useRef } from 'react';
import { Image, BarChart3, Smile, Calendar, MapPin, X, Video, FileVideo, Globe, Plus } from 'lucide-react';
import { VideoPlayer } from '@/components/VideoPlayer';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { EmojiPicker } from './EmojiPicker';
import { useAuth } from '@/hooks/useAuth';
import { ReplySettingsModal, ReplyPermissionIndicator } from './ReplySettings';
import { ReplyPermission } from '@/hooks/useReplySystem';
import { XThreadCreatorModal } from './XThreadCreatorModal';

interface InlinePostCreatorProps {
  onSubmit: (data: any) => void;
  onCancel?: () => void;
  isExpanded: boolean;
  onExpand: () => void;
}

export function InlinePostCreator({ onSubmit, onCancel, isExpanded, onExpand }: InlinePostCreatorProps) {
  const { user } = useAuth();
  const [content, setContent] = useState('');
  const [selectedImages, setSelectedImages] = useState<string[]>([]);
  const [selectedVideos, setSelectedVideos] = useState<string[]>([]);
  const [showPoll, setShowPoll] = useState(false);
  const [pollOptions, setPollOptions] = useState(['', '']);
  const [scheduledDate, setScheduledDate] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [replyPermission, setReplyPermission] = useState<ReplyPermission>('everyone');
  const [showReplySettings, setShowReplySettings] = useState(false);
  const [showThreadCreator, setShowThreadCreator] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);
  
  const characterLimit = 280;
  const remainingChars = characterLimit - content.length;
  const isOverLimit = remainingChars < 0;
  const isNearLimit = remainingChars <= 20 && remainingChars >= 0;

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const newImages: string[] = [];
      Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onload = (e) => {
          newImages.push(e.target?.result as string);
          if (newImages.length === files.length) {
            setSelectedImages(prev => [...prev, ...newImages]);
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const handleVideoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const newVideos: string[] = [];
      Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onload = (e) => {
          newVideos.push(e.target?.result as string);
          if (newVideos.length === files.length) {
            setSelectedVideos(prev => [...prev, ...newVideos]);
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const handleSubmit = () => {
    if (content.trim() && !isOverLimit) {
      const postData = {
        content,
        images: selectedImages,
        videos: selectedVideos,
        poll: showPoll ? pollOptions.filter(opt => opt.trim()) : null,
        scheduledDate: scheduledDate || null,
        replySettings: {
          permission: replyPermission,
          canChange: true
        }
      };
      onSubmit(postData);
      handleReset();
    }
  };
  
  const handleReset = () => {
    setContent('');
    setSelectedImages([]);
    setSelectedVideos([]);
    setShowPoll(false);
    setPollOptions(['', '']);
    setScheduledDate('');
    setShowEmojiPicker(false);
    setIsTyping(false);
    // Don't call onCancel to keep the interface expanded
  };
  
  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newContent = e.target.value;
    setContent(newContent);
    setIsTyping(newContent.length > 0);
  };
  
  const handleEmojiSelect = (emoji: string) => {
    setContent(prev => prev + emoji);
    setIsTyping(true);
  };

  const addPollOption = () => {
    if (pollOptions.length < 4) {
      setPollOptions([...pollOptions, '']);
    }
  };

  const removePollOption = (index: number) => {
    if (pollOptions.length > 2) {
      setPollOptions(pollOptions.filter((_, i) => i !== index));
    }
  };

  const updatePollOption = (index: number, value: string) => {
    const newOptions = [...pollOptions];
    newOptions[index] = value;
    setPollOptions(newOptions);
  };

  return (
    <div className="border-b border-border p-4">
      <div className="flex gap-3">
        <Avatar className="w-12 h-12">
          <AvatarImage src={user?.avatar} />
          <AvatarFallback>{user?.name?.[0] || 'U'}</AvatarFallback>
        </Avatar>
        
        <div className="flex-1">
          {/* Text Input */}
          <div className="relative">
            <textarea
              placeholder="What's happening in AI?"
              value={content}
              onChange={handleContentChange}
              onFocus={onExpand}
              className="w-full resize-none border-none outline-none bg-transparent text-xl placeholder:text-muted-foreground/60 min-h-[120px]"
              style={{ fontSize: '20px', lineHeight: '1.5' }}
            />
            {/* Typing Indicator */}
            {isTyping && (
              <div className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                <div className="flex gap-1">
                  <div className="w-1 h-1 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-1 h-1 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-1 h-1 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
                <span>Typing...</span>
              </div>
            )}
          </div>

          {/* Selected Images */}
          {selectedImages.length > 0 && (
            <div className="mt-3 grid grid-cols-2 gap-2">
              {selectedImages.map((image, index) => (
                <div key={index} className="relative">
                  <img 
                    src={image} 
                    alt={`Upload ${index + 1}`} 
                    className="w-full h-32 object-cover rounded-lg border border-border"
                  />
                  <button
                    onClick={() => setSelectedImages(selectedImages.filter((_, i) => i !== index))}
                    className="absolute top-2 right-2 w-6 h-6 bg-black/60 rounded-full flex items-center justify-center text-white hover:bg-black/80"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Selected Videos */}
          {selectedVideos.length > 0 && (
            <div className="mt-3 space-y-2">
              {selectedVideos.map((video, index) => (
                <div key={index} className="relative">
                  <VideoPlayer 
                    src={video}
                    className="w-full h-64"
                    autoPlay={false}
                  />
                  <button
                    onClick={() => setSelectedVideos(selectedVideos.filter((_, i) => i !== index))}
                    className="absolute top-2 right-2 w-6 h-6 bg-black/60 rounded-full flex items-center justify-center text-white hover:bg-black/80 z-10"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Poll Options */}
          {showPoll && (
            <div className="mt-3 space-y-2">
              <div className="text-sm font-medium text-foreground mb-2">Poll Options:</div>
              {pollOptions.map((option, index) => (
                <div key={index} className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder={`Option ${index + 1}`}
                    value={option}
                    onChange={(e) => updatePollOption(index, e.target.value)}
                    className="flex-1 p-2 border border-border rounded-lg bg-background"
                  />
                  {pollOptions.length > 2 && (
                    <button
                      onClick={() => removePollOption(index)}
                      className="p-2 text-muted-foreground hover:text-destructive"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
              {pollOptions.length < 4 && (
                <button
                  onClick={addPollOption}
                  className="text-primary hover:text-primary/80 text-sm"
                >
                  + Add option
                </button>
              )}
            </div>
          )}

          {/* Schedule Date */}
          {scheduledDate && (
            <div className="mt-3 p-2 bg-muted rounded-lg">
              <div className="text-sm text-muted-foreground">Scheduled for:</div>
              <div className="text-sm font-medium">{new Date(scheduledDate).toLocaleString()}</div>
            </div>
          )}

          {/* Actions Bar */}
          <div>
            <div className="flex items-center justify-between mt-4 pt-3 border-t border-border">
              <div className="flex items-center gap-1">
                {/* Image Upload */}
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="p-2 hover:bg-primary/10 rounded-full transition-colors text-primary"
                  title="Add photos or videos"
                >
                  <Image className="w-5 h-5" />
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  className="hidden"
                />

                {/* Video Upload */}
                <button
                  onClick={() => videoInputRef.current?.click()}
                  className="p-2 hover:bg-primary/10 rounded-full transition-colors text-primary"
                  title="Add video"
                >
                  <Video className="w-5 h-5" />
                </button>
                <input
                  ref={videoInputRef}
                  type="file"
                  accept="video/*"
                  multiple
                  onChange={handleVideoUpload}
                  className="hidden"
                />

                {/* Poll */}
                <button
                  onClick={() => setShowPoll(!showPoll)}
                  className={`p-2 hover:bg-primary/10 rounded-full transition-colors ${
                    showPoll ? 'text-primary bg-primary/10' : 'text-primary'
                  }`}
                  title="Add a poll"
                >
                  <BarChart3 className="w-5 h-5" />
                </button>

                {/* Emoji */}
                <button
                  onClick={() => setShowEmojiPicker(true)}
                  className="p-2 hover:bg-primary/10 rounded-full transition-colors text-primary"
                  title="Add emoji"
                >
                  <Smile className="w-5 h-5" />
                </button>

                {/* Thread Creation */}
                <button
                  onClick={() => setShowThreadCreator(true)}
                  className="p-2 hover:bg-primary/10 rounded-full transition-colors text-primary"
                  title="Add to thread"
                >
                  <Plus className="w-5 h-5" />
                </button>

                {/* Schedule */}
                <button
                  onClick={() => {
                    const date = prompt('Schedule post (YYYY-MM-DD HH:MM):');
                    if (date) {
                      setScheduledDate(date);
                    }
                  }}
                  className={`p-2 hover:bg-primary/10 rounded-full transition-colors ${
                    scheduledDate ? 'text-primary bg-primary/10' : 'text-primary'
                  }`}
                  title="Schedule post"
                >
                  <Calendar className="w-5 h-5" />
                </button>

                {/* Location */}
                <button
                  className="p-2 hover:bg-primary/10 rounded-full transition-colors text-primary"
                  title="Add location"
                >
                  <MapPin className="w-5 h-5" />
                </button>
                
                {/* Reply Permission */}
                <ReplyPermissionIndicator
                  permission={replyPermission}
                  onClick={() => setShowReplySettings(true)}
                  showText={false}
                  size="sm"
                  className="p-2 hover:bg-primary/10 rounded-full transition-colors"
                />
              </div>

              {/* Character Count and Post Button */}
              <div className="flex items-center gap-3">
                {content.length > 0 && (
                  <div className="flex items-center gap-2">
                    <div className="relative w-6 h-6">
                      <svg className="w-6 h-6 transform -rotate-90" viewBox="0 0 24 24">
                        <circle
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="2"
                          fill="none"
                          className="text-muted-foreground/20"
                        />
                        <circle
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="2"
                          fill="none"
                          strokeDasharray={`${(content.length / characterLimit) * 62.83} 62.83`}
                          className={isOverLimit ? 'text-destructive' : isNearLimit ? 'text-yellow-500' : 'text-primary'}
                        />
                      </svg>
                    </div>
                    {isNearLimit && (
                      <span className={`text-xs ${isOverLimit ? 'text-destructive' : 'text-yellow-500'}`}>
                        {remainingChars}
                      </span>
                    )}
                  </div>
                )}
                
                <div className="flex gap-2">
                  {onCancel && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleReset}
                      className="rounded-full"
                    >
                      Cancel
                    </Button>
                  )}
                  <Button
                    onClick={handleSubmit}
                    disabled={!content.trim() || isOverLimit}
                    className="rounded-full px-6 font-semibold"
                  >
                    {scheduledDate ? 'Schedule' : 'Post'}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Emoji Picker */}
      <EmojiPicker 
        isOpen={showEmojiPicker}
        onClose={() => setShowEmojiPicker(false)}
        onEmojiSelect={handleEmojiSelect}
      />
      
      {/* Reply Settings Modal */}
      <ReplySettingsModal
        isOpen={showReplySettings}
        onClose={() => setShowReplySettings(false)}
        currentSettings={{
          permission: replyPermission,
          canChange: true
        }}
        onSave={(newSettings) => {
          setReplyPermission(newSettings.permission);
          setShowReplySettings(false);
        }}
        isCreating={true}
      />
      
      {/* Thread Creator Modal */}
      <XThreadCreatorModal 
        isOpen={showThreadCreator}
        onClose={() => setShowThreadCreator(false)}
        onThreadSubmit={(content) => {
          console.log('Thread created:', content);
          // Handle thread creation logic here
        }}
      />
    </div>
  );
}