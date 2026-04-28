import React from 'react';
import { Settings as SettingsIcon, Shield, Bell, Eye, Lock, Users, Palette, Globe } from 'lucide-react';
import { SEO } from '@/components/SEO';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';

export default function Settings() {
  return (
    <div className="min-h-screen">
      <SEO 
        title="Settings & Privacy"
        description="Manage your account settings, privacy preferences, and customize your JD Chase experience. Control notifications, security, and data preferences."
        keywords="settings, privacy, account management, notifications, security, preferences"
        canonical={`${window.location.origin}/settings`}
      />
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="p-4">
          <h1 className="text-2xl font-bold">Settings & Privacy</h1>
          <p className="text-muted-foreground">Manage your account settings and privacy preferences</p>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-6">
        
        {/* Account Settings */}
        <div className="bg-card rounded-2xl border border-border p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <SettingsIcon className="w-5 h-5" />
            Account Settings
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Email notifications</p>
                <p className="text-sm text-muted-foreground">Receive email updates about your activity</p>
              </div>
              <Switch />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Push notifications</p>
                <p className="text-sm text-muted-foreground">Get notified about new messages and activity</p>
              </div>
              <Switch defaultChecked />
            </div>
          </div>
        </div>

        {/* Privacy Settings */}
        <div className="bg-card rounded-2xl border border-border p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Privacy & Safety
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Private account</p>
                <p className="text-sm text-muted-foreground">Only approved followers can see your posts</p>
              </div>
              <Switch />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Allow messages from anyone</p>
                <p className="text-sm text-muted-foreground">Let anyone send you direct messages</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Show online status</p>
                <p className="text-sm text-muted-foreground">Let others see when you're active</p>
              </div>
              <Switch defaultChecked />
            </div>
          </div>
        </div>

        {/* Display Settings */}
        <div className="bg-card rounded-2xl border border-border p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Palette className="w-5 h-5" />
            Display & Accessibility
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Dark mode</p>
                <p className="text-sm text-muted-foreground">Use dark theme for better viewing in low light</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Reduce motion</p>
                <p className="text-sm text-muted-foreground">Minimize animations and transitions</p>
              </div>
              <Switch />
            </div>
          </div>
        </div>

        {/* Data & Storage */}
        <div className="bg-card rounded-2xl border border-border p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Globe className="w-5 h-5" />
            Data & Storage
          </h2>
          <div className="space-y-4">
            <Button variant="outline" className="w-full justify-start">
              Download your data
            </Button>
            <Button variant="outline" className="w-full justify-start">
              Clear cache
            </Button>
            <Button variant="destructive" className="w-full justify-start">
              Delete account
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}