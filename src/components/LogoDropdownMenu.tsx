import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, 
  Crown, 
  Bookmark, 
  Settings, 
  HelpCircle, 
  ExternalLink,
  MoreHorizontal,
  Plus,
  Users,
  X,
  ShoppingBag,
  MessageSquare,
  Bell,
  Sparkles,
  User as UserIcon,
  UserPlus
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { ROUTE_PATHS } from '@/lib/index';

interface LogoDropdownMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onShowPublishOptions?: () => void;
}

export function LogoDropdownMenu({ isOpen, onClose, onShowPublishOptions }: LogoDropdownMenuProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showAccountMenu, setShowAccountMenu] = useState(false);

  // Prevent body scroll when menu is open on mobile
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      // Ensure menu appears above everything
      document.body.style.position = 'relative';
    } else {
      document.body.style.overflow = 'unset';
      document.body.style.position = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
      document.body.style.position = 'unset';
    };
  }, [isOpen]);

  // Match desktop navigation items exactly
  const menuItems = [
    {
      icon: Users,
      label: 'Social',
      action: () => {
        navigate(ROUTE_PATHS.HOME);
        onClose();
      }
    },
    {
      icon: UserPlus,
      label: 'Clubs',
      action: () => {
        navigate(ROUTE_PATHS.CLUBS);
        onClose();
      }
    },
    {
      icon: ShoppingBag,
      label: 'AI Network',
      action: () => {
        navigate(ROUTE_PATHS.AI_NETWORK);
        onClose();
      }
    },
    {
      icon: MessageSquare,
      label: 'Messages',
      action: () => {
        navigate(ROUTE_PATHS.MESSAGES);
        onClose();
      }
    },
    {
      icon: UserIcon,
      label: 'Profile',
      action: () => {
        navigate(`/profile/${user?.username}`);
        onClose();
      }
    },
    {
      icon: Bookmark,
      label: 'Saved',
      action: () => {
        navigate(ROUTE_PATHS.SAVED);
        onClose();
      }
    },
    {
      icon: Sparkles,
      label: 'Dashboard',
      action: () => {
        navigate(ROUTE_PATHS.DASHBOARD);
        onClose();
      }
    },
    {
      icon: Crown,
      label: 'Premium',
      action: () => {
        navigate(ROUTE_PATHS.PREMIUM);
        onClose();
      }
    },
    {
      icon: Settings,
      label: 'Settings & Privacy',
      action: () => {
        navigate(ROUTE_PATHS.SETTINGS);
        onClose();
      }
    },
    {
      icon: Plus,
      label: 'Publish',
      action: () => {
        if (onShowPublishOptions) {
          onShowPublishOptions();
        } else {
          navigate(ROUTE_PATHS.PUBLISH);
        }
        onClose();
      }
    },
    {
      icon: HelpCircle,
      label: 'Help Center',
      action: () => {
        // Add help center logic
        onClose();
      }
    }
  ];

  // Mock accounts for demonstration
  const mockAccounts = [
    { id: '1', name: user?.name || 'Current User', username: user?.username || 'user', avatar: user?.avatar, isActive: true },
    { id: '2', name: 'Business Account', username: 'business_user', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&h=100&fit=crop', isActive: false },
  ];

  const handleAccountSwitch = (accountId: string) => {
    console.log('Switching to account:', accountId);
    // Add account switching logic here
    setShowAccountMenu(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Mobile: Full screen overlay with slide-in drawer */}
          <div className="lg:hidden fixed inset-0 z-[60]">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={onClose}
            />
            
            {/* Slide-in Drawer - 70% width like X.com */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ 
                type: 'tween', 
                duration: 0.3, 
                ease: [0.4, 0.0, 0.2, 1] // Custom cubic-bezier for smooth entry/exit
              }}
              className="absolute left-0 top-0 bottom-0 w-[80%] max-w-xs bg-background border-r border-border shadow-2xl overflow-y-auto z-50"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-border">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                    <span className="text-primary-foreground font-bold text-lg">S</span>
                  </div>
                  <span className="text-xl font-bold">Account info</span>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-accent rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* User Profile Section */}
              <div className="p-4 border-b border-border">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img 
                      src={user?.avatar} 
                      alt={user?.name}
                      className="w-12 h-12 rounded-full"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold truncate">{user?.name}</p>
                      <p className="text-sm text-muted-foreground truncate">@{user?.username}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowAccountMenu(!showAccountMenu)}
                    className="p-2 hover:bg-accent rounded-full transition-colors"
                  >
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>

                {/* Account Management Menu */}
                <AnimatePresence>
                  {showAccountMenu && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4 pt-4 border-t border-border"
                    >
                      <div className="space-y-2">
                        {mockAccounts.map((account) => (
                          <button
                            key={account.id}
                            onClick={() => handleAccountSwitch(account.id)}
                            className={`w-full flex items-center gap-3 p-2 rounded-lg transition-colors text-left ${
                              account.isActive ? 'bg-primary/10 text-primary' : 'hover:bg-accent'
                            }`}
                          >
                            <img 
                              src={account.avatar} 
                              alt={account.name}
                              className="w-8 h-8 rounded-full"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="font-medium truncate text-sm">{account.name}</p>
                              <p className="text-xs text-muted-foreground truncate">@{account.username}</p>
                            </div>
                            {account.isActive && (
                              <div className="w-2 h-2 bg-primary rounded-full" />
                            )}
                          </button>
                        ))}
                        
                        <div className="pt-2 border-t border-border space-y-1">
                          <button className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-accent transition-colors text-left">
                            <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                              <Plus className="w-4 h-4" />
                            </div>
                            <span className="text-sm font-medium">Add an existing account</span>
                          </button>
                          <button className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-accent transition-colors text-left">
                            <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                              <Users className="w-4 h-4" />
                            </div>
                            <span className="text-sm font-medium">Create a new account</span>
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Menu Items */}
              <div className="py-2">
                {menuItems.map((item, index) => (
                  <button
                    key={index}
                    onClick={item.action}
                    className="w-full flex items-center gap-4 px-4 py-4 hover:bg-accent transition-colors text-left"
                  >
                    <item.icon className="w-6 h-6" />
                    <span className="font-medium text-lg">{item.label}</span>
                    {item.label === 'Open LennbtAI' && (
                      <ExternalLink className="w-4 h-4 ml-auto text-muted-foreground" />
                    )}
                  </button>
                ))}
              </div>

              {/* Logout */}
              <div className="border-t border-border p-2">
                <button
                  onClick={() => {
                    logout();
                    onClose();
                  }}
                  className="w-full flex items-center gap-4 px-4 py-4 hover:bg-accent transition-colors text-left text-destructive"
                >
                  <span className="font-medium text-lg">Log out @{user?.username}</span>
                </button>
              </div>
            </motion.div>
          </div>

          {/* Desktop: Positioned dropdown (unchanged) */}
          <div className="hidden lg:block">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              className="absolute top-full left-0 w-80 bg-background border border-border rounded-2xl shadow-2xl overflow-hidden z-50"
            >
              {/* Desktop content - same as before but simplified */}
              <div className="p-4 border-b border-border">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img 
                      src={user?.avatar} 
                      alt={user?.name}
                      className="w-12 h-12 rounded-full"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold truncate">{user?.name}</p>
                      <p className="text-sm text-muted-foreground truncate">@{user?.username}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowAccountMenu(!showAccountMenu)}
                    className="p-2 hover:bg-accent rounded-full transition-colors"
                  >
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>

                <AnimatePresence>
                  {showAccountMenu && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4 pt-4 border-t border-border"
                    >
                      <div className="space-y-2">
                        {mockAccounts.map((account) => (
                          <button
                            key={account.id}
                            onClick={() => handleAccountSwitch(account.id)}
                            className={`w-full flex items-center gap-3 p-2 rounded-lg transition-colors text-left ${
                              account.isActive ? 'bg-primary/10 text-primary' : 'hover:bg-accent'
                            }`}
                          >
                            <img 
                              src={account.avatar} 
                              alt={account.name}
                              className="w-8 h-8 rounded-full"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="font-medium truncate text-sm">{account.name}</p>
                              <p className="text-xs text-muted-foreground truncate">@{account.username}</p>
                            </div>
                            {account.isActive && (
                              <div className="w-2 h-2 bg-primary rounded-full" />
                            )}
                          </button>
                        ))}
                        
                        <div className="pt-2 border-t border-border space-y-1">
                          <button className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-accent transition-colors text-left">
                            <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                              <Plus className="w-4 h-4" />
                            </div>
                            <span className="text-sm font-medium">Add an existing account</span>
                          </button>
                          <button className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-accent transition-colors text-left">
                            <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                              <Users className="w-4 h-4" />
                            </div>
                            <span className="text-sm font-medium">Create a new account</span>
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="py-2">
                {menuItems.map((item, index) => (
                  <button
                    key={index}
                    onClick={item.action}
                    className="w-full flex items-center gap-4 px-4 py-3 hover:bg-accent transition-colors text-left"
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                    {item.label === 'Open LennbtAI' && (
                      <ExternalLink className="w-4 h-4 ml-auto text-muted-foreground" />
                    )}
                  </button>
                ))}
              </div>

              <div className="border-t border-border p-2">
                <button
                  onClick={() => {
                    logout();
                    onClose();
                  }}
                  className="w-full flex items-center gap-4 px-4 py-3 hover:bg-accent transition-colors text-left text-destructive"
                >
                  <span className="font-medium">Log out @{user?.username}</span>
                </button>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}