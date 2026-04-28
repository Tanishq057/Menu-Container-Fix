import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Image, FileImage, BarChart3, Smile, Calendar, MapPin, Users, ChevronDown } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useAuth } from '@/hooks/useAuth';

interface PostCreationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PostCreationModal({ isOpen, onClose }: PostCreationModalProps) {
  const { user } = useAuth();
  const [content, setContent] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedClub, setSelectedClub] = useState<string>('none');
  
  // Mock user clubs data
  const userClubs = [
    { id: 'ai-innovators', name: 'AI Innovators Hub', role: 'admin' },
    { id: 'startup-founders', name: 'Startup Founders Network', role: 'member' },
    { id: 'design-collective', name: 'Design Collective', role: 'member' }
  ];
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const characterLimit = 280;
  const remainingChars = characterLimit - content.length;
  const isOverLimit = remainingChars < 0;
  const isNearLimit = remainingChars <= 20 && remainingChars >= 0;

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);
  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePost = () => {
    if (content.trim() && !isOverLimit) {
      // Here you would typically send the post to your backend
      const postData = {
        content,
        image: selectedImage,
        club: selectedClub !== 'none' ? selectedClub : null,
        clubName: selectedClub !== 'none' ? userClubs.find(c => c.id === selectedClub)?.name : null
      };
      console.log('Posting:', postData);
      setContent('');
      setSelectedImage(null);
      setSelectedClub('none');
      onClose();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      handlePost();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 backdrop-blur-sm pt-4 lg:pt-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-background border border-border rounded-2xl w-full max-w-2xl mx-2 lg:mx-4 shadow-2xl max-h-[90vh] lg:max-h-none overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <button
            onClick={onClose}
            className="p-2 hover:bg-accent rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <span className="text-sm text-muted-foreground">Drafts</span>
        </div>

        {/* Content */}
        <div className="p-4 lg:p-6 overflow-y-auto max-h-[calc(90vh-120px)] lg:max-h-none">
          <div className="flex gap-4">
            {/* User Avatar */}
            <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg flex-shrink-0">
              {user?.name?.charAt(0) || 'U'}
            </div>
            
            <div className="flex-1 space-y-4">
              {/* Text Area */}
              <div className="relative">
                <Textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="What's happening in AI?"
                  className="min-h-[120px] border-none p-0 text-xl placeholder:text-muted-foreground resize-none focus-visible:ring-0 bg-transparent"
                  style={{ 
                    caretColor: '#3b82f6', // Ensure cursor is visible
                    outline: 'none'
                  }}
                />
              </div>
              
              {/* Club Selection */}
              <div className="flex items-center gap-2 p-3 bg-muted/30 rounded-lg">
                <Users className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Share to:</span>
                <Select value={selectedClub} onValueChange={setSelectedClub}>
                  <SelectTrigger className="w-auto border-none bg-transparent h-auto p-0 focus:ring-0">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">Your Profile</SelectItem>
                    {userClubs.map((club) => (
                      <SelectItem key={club.id} value={club.id}>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4" />
                          <span>{club.name}</span>
                          {club.role === 'admin' && (
                            <span className="text-xs bg-primary text-primary-foreground px-1 rounded">Admin</span>
                          )}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Selected Image Preview */}
              {selectedImage && (
                <div className="relative rounded-xl overflow-hidden border border-border">
                  <img 
                    src={selectedImage} 
                    alt="Selected" 
                    className="w-full max-h-64 object-cover"
                  />
                  <button
                    onClick={() => setSelectedImage(null)}
                    className="absolute top-2 right-2 p-1 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Bottom Section */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-4 border-t border-border">
                {/* Media Options */}
                <div className="flex items-center gap-1 overflow-x-auto">
                  {/* Photo Upload */}
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="p-2 hover:bg-primary/10 rounded-full transition-colors text-primary group relative"
                    title="Photo"
                  >
                    <Image className="w-5 h-5" />
                    <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      Photo
                    </span>
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />

                  {/* GIF */}
                  <button
                    className="p-2 hover:bg-primary/10 rounded-full transition-colors text-primary group relative"
                    title="GIF"
                  >
                    <FileImage className="w-5 h-5" />
                    <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      GIF
                    </span>
                  </button>

                  {/* Poll */}
                  <button
                    className="p-2 hover:bg-primary/10 rounded-full transition-colors text-primary group relative"
                    title="Poll"
                  >
                    <BarChart3 className="w-5 h-5" />
                    <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      Poll
                    </span>
                  </button>

                  {/* Emoji */}
                  <button
                    className="p-2 hover:bg-primary/10 rounded-full transition-colors text-primary group relative"
                    title="Emoji"
                  >
                    <Smile className="w-5 h-5" />
                    <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      Emoji
                    </span>
                  </button>

                  {/* Schedule */}
                  <button
                    className="p-2 hover:bg-primary/10 rounded-full transition-colors text-primary group relative"
                    title="Schedule"
                  >
                    <Calendar className="w-5 h-5" />
                    <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      Schedule
                    </span>
                  </button>

                  {/* Location */}
                  <button
                    className="p-2 hover:bg-primary/10 rounded-full transition-colors text-primary group relative"
                    title="Location"
                  >
                    <MapPin className="w-5 h-5" />
                    <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      Location
                    </span>
                  </button>
                </div>

                {/* Character Count and Post Button */}
                <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
                  <div className="flex flex-col items-end">
                    <span className={`text-sm font-medium ${
                      isOverLimit ? 'text-red-500' : 
                      isNearLimit ? 'text-yellow-500' : 
                      'text-muted-foreground'
                    }`}>
                      {remainingChars}
                    </span>
                    {isOverLimit && (
                      <span className="text-xs text-red-500 mt-1 whitespace-nowrap">
                        Limit exceeded
                      </span>
                    )}
                  </div>
                  
                  <Button 
                    onClick={handlePost}
                    disabled={!content.trim() || isOverLimit}
                    className="px-4 sm:px-6 rounded-full font-bold text-sm sm:text-base"
                  >
                    Post
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}