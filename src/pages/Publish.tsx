import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Rocket, 
  ShieldCheck, 
  Sparkles, 
  Zap, 
  Info, 
  CheckCircle2, 
  ArrowLeft,
  ExternalLink
} from 'lucide-react';
import { ROUTE_PATHS } from '@/lib/index';
import { PublishToolForm } from '@/components/Forms';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

/**
 * JD Chase - AI Tool/Model Publishing Page
 * A high-trust interface for researchers and companies to list their innovations.
 */
export default function Publish() {
  const navigate = useNavigate();
  const { user, isAuthenticated, isLoading } = useAuth();
  const [isSuccess, setIsSuccess] = useState(false);
  const [submittedData, setSubmittedData] = useState<any>(null);

  const handlePublishSubmit = (data: any) => {
    console.log('Publishing tool:', data);
    setSubmittedData(data);
    // Simulate API call to Supabase (coming soon)
    setTimeout(() => {
      setIsSuccess(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1500);
  };

  // Show loading state to prevent authentication flash
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-6 animate-pulse">
          <Sparkles className="w-8 h-8 text-primary" />
        </div>
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-6">
          <ShieldCheck className="w-8 h-8 text-muted-foreground" />
        </div>
        <h1 className="text-2xl font-bold mb-2">Authentication Required</h1>
        <p className="text-muted-foreground max-w-md mb-8">
          Please sign in to your JD Chase account to publish AI tools, models, or datasets to the AI Network.
        </p>
        <Button onClick={() => navigate(ROUTE_PATHS.HOME)} variant="default">
          Return Home
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <AnimatePresence mode="wait">
        {!isSuccess ? (
          <motion.div
            key="publish-form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            className="space-y-8"
          >
            {/* Header Section */}
            <div className="text-center mb-8">
              <button
                onClick={() => navigate(-1)}
                className="flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors mb-8 group"
              >
                <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                Back to AI Network
              </button>
              
              <div className="max-w-2xl mx-auto">
                <h1 className="linkedin-heading-xl text-foreground flex items-center justify-center gap-3 mb-4">
                  Publish Your AI Innovation
                  <Sparkles className="w-8 h-8 text-primary" />
                </h1>
                <p className="linkedin-body-lg text-muted-foreground mb-6">
                  Share your tools and models with the global JD Chase community.
                  Reach thousands of developers, researchers, and enterprise buyers.
                </p>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/50 rounded-full border border-border text-sm font-medium">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Listing as: <span className="text-primary">@{user?.username}</span>
                </div>
              </div>
            </div>

            {/* Main Form Area */}
            <div className="max-w-3xl mx-auto">
              <Card className="p-8 md:p-10 border-border/60 shadow-xl shadow-primary/5 bg-card/50 backdrop-blur-sm">
                <PublishToolForm onSubmit={handlePublishSubmit} />
              </Card>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="success-state"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center min-h-[60vh] text-center py-12"
          >
            <div className="w-24 h-24 bg-emerald-500/10 rounded-full flex items-center justify-center mb-8 relative">
              <CheckCircle2 className="w-12 h-12 text-emerald-500" />
              <motion.div 
                className="absolute inset-0 rounded-full border-2 border-emerald-500"
                initial={{ scale: 1, opacity: 0.5 }}
                animate={{ scale: 1.5, opacity: 0 }}
                transition={{ repeat: Infinity, duration: 2 }}
              />
            </div>
            <h2 className="text-4xl font-bold mb-4 tracking-tight">Submission Received!</h2>
            <p className="text-xl text-muted-foreground max-w-lg mb-10">
              Your {submittedData?.type || 'item'} "<span className="text-foreground font-semibold">{submittedData?.name}</span>" is currently being reviewed by our neural verification engine. 
              You'll receive a notification on your profile once it's live.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={() => navigate(ROUTE_PATHS.AI_NETWORK)}
                size="lg" 
                className="px-8"
              >
                Go to AI Network
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="px-8"
                onClick={() => navigate(ROUTE_PATHS.PROFILE.replace(':username', user?.username || ''))}
              >
                View My Dashboard
              </Button>
            </div>

            <div className="mt-12 pt-12 border-t border-border w-full max-w-2xl">
              <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-6">Next Steps</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <NextStepCard 
                  title="Verification"
                  desc="Review takes 2-4 hours"
                  num="01"
                />
                <NextStepCard 
                  title="Live Feed"
                  desc="Automatic post to feed"
                  num="02"
                />
                <NextStepCard 
                  title="Analytics"
                  desc="Track views & sales"
                  num="03"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}


function NextStepCard({ title, desc, num }: { title: string, desc: string, num: string }) {
  return (
    <div className="relative p-4 rounded-xl bg-muted/30 border border-border text-left">
      <span className="absolute top-2 right-4 text-3xl font-black text-foreground/5 italic">{num}</span>
      <h5 className="font-bold text-sm mb-1">{title}</h5>
      <p className="text-xs text-muted-foreground">{desc}</p>
    </div>
  );
}
