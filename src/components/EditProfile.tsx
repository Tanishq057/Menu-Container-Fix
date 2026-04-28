import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Camera, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/hooks/useAuth';

interface EditProfileProps {
  isOpen: boolean;
  onClose: () => void;
}

export function EditProfile({ isOpen, onClose }: EditProfileProps) {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    bio: user?.bio || '',
    location: user?.location || '',
    website: user?.website || '',
    birthday: user?.birthday || '',
  });

  const [profileImage, setProfileImage] = useState(user?.avatar || '');
  const [bannerImage, setBannerImage] = useState(user?.banner || '');

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleProfileImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfileImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleBannerImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setBannerImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    // Here you would typically save the data to your backend
    console.log('Saving profile data:', { ...formData, profileImage, bannerImage });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-background border border-border rounded-2xl w-full max-w-2xl mx-4 shadow-2xl max-h-[90vh] overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <button
            onClick={onClose}
            className="p-2 hover:bg-accent rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <h2 className="text-xl font-bold">Edit profile</h2>
          <Button onClick={handleSave} className="px-6">
            Save
          </Button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-80px)]">
          {/* Banner Section */}
          <div className="relative">
            <div className="h-48 bg-gradient-to-r from-primary/20 to-primary/10 relative overflow-hidden">
              {bannerImage && (
                <img 
                  src={bannerImage} 
                  alt="Banner" 
                  className="w-full h-full object-cover"
                />
              )}
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                <div className="flex gap-4">
                  <label className="cursor-pointer p-2 bg-black/50 rounded-full hover:bg-black/70 transition-colors">
                    <Camera className="w-5 h-5 text-white" />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleBannerImageChange}
                      className="hidden"
                    />
                  </label>
                  {bannerImage && (
                    <button
                      onClick={() => setBannerImage('')}
                      className="p-2 bg-black/50 rounded-full hover:bg-black/70 transition-colors"
                    >
                      <X className="w-5 h-5 text-white" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Profile Picture */}
            <div className="absolute -bottom-20 left-6">
              <div className="relative">
                <div className="w-32 h-32 rounded-full border-4 border-background overflow-hidden bg-muted relative flex items-center justify-center">
                  {profileImage ? (
                    <img 
                      src={profileImage} 
                      alt="" 
                      className="w-full h-full object-cover absolute inset-0"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                      <Camera className="w-8 h-8 text-muted-foreground/50" />
                    </div>
                  )}
                </div>
                <label className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center cursor-pointer opacity-0 hover:opacity-100 transition-opacity">
                  <Camera className="w-6 h-6 text-white" />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleProfileImageChange}
                    className="sr-only"
                    style={{ display: 'none' }}
                  />
                </label>
              </div>
            </div>
          </div>

          {/* Form Fields */}
          <div className="p-6 pt-24 space-y-6">
            

            {/* Name */}
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="Your name"
                maxLength={50}
              />
              <p className="text-xs text-muted-foreground text-right">
                {formData.name.length}/50
              </p>
            </div>

            {/* Bio */}
            <div className="space-y-2">
              <Label htmlFor="bio">Bio</Label>
              <Textarea
                id="bio"
                value={formData.bio}
                onChange={(e) => handleInputChange('bio', e.target.value)}
                placeholder="Tell us about yourself"
                maxLength={160}
                rows={3}
              />
              <p className="text-xs text-muted-foreground text-right">
                {formData.bio.length}/160
              </p>
            </div>

            {/* Location */}
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                value={formData.location}
                onChange={(e) => handleInputChange('location', e.target.value)}
                placeholder="Where are you based?"
                maxLength={30}
              />
            </div>

            {/* Website */}
            <div className="space-y-2">
              <Label htmlFor="website">Website</Label>
              <Input
                id="website"
                value={formData.website}
                onChange={(e) => handleInputChange('website', e.target.value)}
                placeholder="https://yourwebsite.com"
                maxLength={100}
              />
            </div>

            {/* Birthday */}
            <div className="space-y-2">
              <Label htmlFor="birthday">Birthday</Label>
              <Input
                id="birthday"
                type="date"
                value={formData.birthday}
                onChange={(e) => handleInputChange('birthday', e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                This won't be shown publicly. It helps us show you relevant content and ads.
              </p>
            </div>

            {/* Professional Info */}
            <div className="bg-card border border-border rounded-xl p-4 space-y-4">
              <h3 className="font-semibold">Professional Information</h3>
              
              <div className="space-y-2">
                <Label htmlFor="company">Company</Label>
                <Input
                  id="company"
                  value={user?.company || ''}
                  placeholder="Your company or organization"
                  maxLength={50}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="skills">Skills</Label>
                <Input
                  placeholder="AI, Machine Learning, Python (comma separated)"
                  maxLength={100}
                />
                <p className="text-xs text-muted-foreground">
                  Add up to 5 skills that represent your expertise
                </p>
              </div>
            </div>


            {/* Bottom Padding */}
            <div className="h-6"></div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}