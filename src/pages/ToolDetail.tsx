import React, { useState, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { SEO } from '@/components/SEO';
import { motion } from 'framer-motion';
import { 
  ArrowLeft,
  Star, 
  MessageSquare, 
  Heart, 
  Share2, 
  Download,
  ExternalLink,
  Github,
  Mail,
  Phone,
  Globe,
  Calendar,
  Users,
  TrendingUp,
  Eye,
  Bookmark,
  Flag,
  Copy,
  CheckCircle2,
  Zap,
  Shield,
  Award,
  Clock,
  Cpu,
  Database,
  Code,
  Layers,
  UserPlus,
  Play
} from 'lucide-react';
import { AITool, User, ROUTE_PATHS } from '@/lib/index';
import { demoAITools, demoUsers } from '@/data/index';
import { AIToolCard } from '@/components/Cards';
import { UniversalShareModal } from '@/components/UniversalShareModal';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { IMAGES } from '@/assets/images';

export default function ToolDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [collaborationRequested, setCollaborationRequested] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  
  // CRITICAL: Scroll to top when tool detail opens
  React.useEffect(() => {
    console.log('🔝 TOOL DETAIL OPENED - Scrolling to top');
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [id]); // Re-run when tool ID changes
  const [showContactInfo, setShowContactInfo] = useState(false);

  // Find the tool by ID
  const tool = useMemo(() => {
    return demoAITools.find(t => t.id === id);
  }, [id]);

  // Find the seller
  const seller = useMemo(() => {
    return tool ? demoUsers.find(u => u.id === tool.sellerId) : null;
  }, [tool]);

  // Find related tools based on tags, hashtags, and category
  const relatedTools = useMemo(() => {
    if (!tool) return [];
    
    return demoAITools
      .filter(t => t.id !== tool.id) // Exclude current tool
      .filter(t => {
        // Match by category
        if (t.category === tool.category) return true;
        
        // Match by tags
        const hasMatchingTags = tool.tags.some(tag => 
          t.tags.some(tTag => tTag.toLowerCase().includes(tag.toLowerCase()))
        );
        if (hasMatchingTags) return true;
        
        // Match by hashtags
        if (tool.hashtags && t.hashtags) {
          const hasMatchingHashtags = tool.hashtags.some(hashtag => 
            t.hashtags!.some(tHashtag => tHashtag.toLowerCase() === hashtag.toLowerCase())
          );
          if (hasMatchingHashtags) return true;
        }
        
        return false;
      })
      .slice(0, 6); // Limit to 6 related tools
  }, [tool]);

  if (!tool) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Tool Not Found</h1>
          <p className="text-muted-foreground mb-6">The tool you're looking for doesn't exist.</p>
          <Button onClick={() => navigate(ROUTE_PATHS.AI_NETWORK)}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to AI Network
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title={tool?.name || 'AI Tool'}
        description={tool?.tagline || 'Discover innovative AI tools and services on JD Chase.'}
        keywords={`${tool?.name}, AI tool, ${tool?.category}, artificial intelligence, ${tool?.type}`}
        canonical={`${window.location.origin}/tool/${id}`}
      />
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Tool Header */}
            <div className="space-y-4">
              {/* Back Button and Actions */}
              <div className="flex items-center justify-between mb-4">
                <Button 
                  variant="ghost" 
                  onClick={() => navigate(-1)}
                  className="flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </Button>
                
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsBookmarked(!isBookmarked)}
                    className={isBookmarked ? "bg-primary text-primary-foreground" : ""}
                  >
                    <Bookmark className="w-4 h-4 mr-2" />
                    {isBookmarked ? "Saved" : "Save"}
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setShowShareModal(true)}
                  >
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                  
                  <Button variant="outline" size="sm">
                    <Flag className="w-4 h-4 mr-2" />
                    Report
                  </Button>
                </div>
              </div>
              
              {/* Tool Image and Basic Info */}
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-shrink-0">
                  <img 
                    src={tool.imageUrl} 
                    alt={tool.name}
                    className="w-40 h-40 rounded-2xl object-cover border border-border shadow-lg"
                  />
                </div>
                
                <div className="flex-1 space-y-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h1 className="linkedin-heading-xl">{tool.name}</h1>
                      <Badge variant="secondary" className="text-xs">
                        {tool.type.toUpperCase()}
                      </Badge>
                      {tool.type === 'API Keys' && (
                        <Badge variant="outline" className="text-xs">
                          API
                        </Badge>
                      )}
                    </div>
                    <p className="linkedin-body-lg text-muted-foreground">{tool.tagline}</p>
                  </div>
                  
                  {/* Interactive Engagement Stats */}
                  <div className="flex items-center gap-8 flex-wrap">
                    <button 
                      className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
                      onClick={() => {
                        // Scroll to comments section
                        const commentsSection = document.getElementById('comments-section');
                        if (commentsSection) {
                          commentsSection.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                    >
                      <MessageSquare className="w-5 h-5 group-hover:bg-primary/10 rounded-full p-0.5" />
                      <span className="linkedin-body-md font-medium">{tool.commentsCount} comments</span>
                    </button>
                    
                    <button 
                      className={`flex items-center gap-2 transition-colors group ${
                        isLiked ? 'text-red-500' : 'text-muted-foreground hover:text-red-500'
                      }`}
                      onClick={() => setIsLiked(!isLiked)}
                    >
                      <Heart className={`w-5 h-5 group-hover:bg-red-500/10 rounded-full p-0.5 ${
                        isLiked ? 'fill-current' : ''
                      }`} />
                      <span className="linkedin-body-md font-medium">
                        {isLiked ? tool.likesCount + 1 : tool.likesCount} likes
                      </span>
                    </button>
                    
                    <button 
                      className="flex items-center gap-2 text-muted-foreground hover:text-green-600 transition-colors group"
                      onClick={() => setShowShareModal(true)}
                    >
                      <Share2 className="w-5 h-5 group-hover:bg-green-600/10 rounded-full p-0.5" />
                      <span className="linkedin-body-md font-medium">{tool.sharesCount} shares</span>
                    </button>
                  </div>
                  
                  {/* Tags and Category */}
                  <div className="flex flex-wrap gap-2.5">
                    <Badge variant="default" className="bg-primary/10 text-primary px-3 py-1">
                      {tool.category}
                    </Badge>
                    {tool.tags.map((tag, index) => (
                      <Badge key={index} variant="secondary" className="px-3 py-1">
                        {tag}
                      </Badge>
                    ))}
                    {tool.hashtags && tool.hashtags.map((hashtag, index) => (
                      <Badge key={`hashtag-${index}`} variant="outline" className="text-primary px-3 py-1">
                        {hashtag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="px-8" asChild>
                  {tool.websiteUrl ? (
                    <a href={tool.websiteUrl} target="_blank" rel="noopener noreferrer">
                      <Play className="w-5 h-5 mr-2" />
                      Try Now
                    </a>
                  ) : (
                    <span>
                      {tool.price === 'free' ? (
                        <>
                          <Play className="w-5 h-5 mr-2" />
                          Try Free
                        </>
                      ) : (
                        <>
                          <Zap className="w-5 h-5 mr-2" />
                          Get for ₹{tool.price} {tool.pricingType && `(${tool.pricingType})`}
                        </>
                      )}
                    </span>
                  )}
                </Button>
                
                {tool.demoUrl && (
                  <Button variant="outline" size="lg" asChild>
                    <a href={tool.demoUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-5 h-5 mr-2" />
                      Try Demo
                    </a>
                  </Button>
                )}
                
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={() => setIsLiked(!isLiked)}
                  className={isLiked ? "text-red-500 border-red-200" : ""}
                >
                  <Heart className={`w-5 h-5 mr-2 ${isLiked ? 'fill-current' : ''}`} />
                  {isLiked ? 'Liked' : 'Like'}
                </Button>
              </div>
            </div>

            {/* Detailed Information Tabs */}
            <div>
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="codes">Codes</TabsTrigger>
                  <TabsTrigger value="comments">Comments</TabsTrigger>
                  <TabsTrigger value="collaborators">Collaborators</TabsTrigger>
                </TabsList>
                
                <TabsContent value="overview" className="space-y-4 mt-4">
                  {/* Description */}
                  <Card>
                    <CardHeader>
                      <h3 className="text-lg font-semibold">Description</h3>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground leading-relaxed">{tool.description}</p>
                    </CardContent>
                  </Card>
                  
                  {/* Use Cases */}
                  {tool.useCases && (
                    <Card>
                      <CardHeader>
                        <h3 className="text-lg font-semibold">Use Cases</h3>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {tool.useCases.map((useCase, index) => (
                            <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-accent/30">
                              <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                              <span>{useCase}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )}
                  
                  {/* Links */}
                  {(tool.documentation || tool.githubUrl || tool.demoUrl) && (
                    <Card>
                      <CardHeader>
                        <h3 className="text-lg font-semibold">Resources</h3>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap gap-3">
                          {tool.documentation && (
                            <Button variant="outline" asChild>
                              <a href={tool.documentation} target="_blank" rel="noopener noreferrer">
                                <Globe className="w-4 h-4 mr-2" />
                                Documentation
                              </a>
                            </Button>
                          )}
                          {tool.githubUrl && (
                            <Button variant="outline" asChild>
                              <a href={tool.githubUrl} target="_blank" rel="noopener noreferrer">
                                <Github className="w-4 h-4 mr-2" />
                                GitHub
                              </a>
                            </Button>
                          )}
                          {tool.demoUrl && (
                            <Button variant="outline" asChild>
                              <a href={tool.demoUrl} target="_blank" rel="noopener noreferrer">
                                <ExternalLink className="w-4 h-4 mr-2" />
                                Live Demo
                              </a>
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </TabsContent>
                
                <TabsContent value="codes" className="space-y-4 mt-4">
                  {/* Code Libraries & GitHub Integration */}
                  <Card>
                    <CardHeader>
                      <h3 className="text-lg font-semibold flex items-center gap-2">
                        <Code className="w-5 h-5" />
                        Code Libraries & Resources
                      </h3>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {tool.githubUrl && (
                          <div className="flex items-center gap-3 p-4 rounded-lg bg-accent/20">
                            <Github className="w-6 h-6 text-primary" />
                            <div className="flex-1">
                              <h4 className="font-medium">GitHub Repository</h4>
                              <p className="text-sm text-muted-foreground">Access source code and documentation</p>
                            </div>
                            <Button variant="outline" size="sm" asChild>
                              <a href={tool.githubUrl} target="_blank" rel="noopener noreferrer">
                                <ExternalLink className="w-4 h-4 mr-2" />
                                View Code
                              </a>
                            </Button>
                          </div>
                        )}
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="p-4 rounded-lg border border-border">
                            <h4 className="font-medium mb-2 flex items-center gap-2">
                              <Database className="w-4 h-4" />
                              Installation
                            </h4>
                            <code className="text-sm bg-muted p-2 rounded block">
                              npm install {tool.name.toLowerCase().replace(/\s+/g, '-')}
                            </code>
                          </div>
                          
                          <div className="p-4 rounded-lg border border-border">
                            <h4 className="font-medium mb-2 flex items-center gap-2">
                              <Layers className="w-4 h-4" />
                              License
                            </h4>
                            <p className="text-sm text-muted-foreground">
                              {tool.license || 'MIT License'}
                            </p>
                          </div>
                        </div>
                        
                        {tool.technicalSpecs && (
                          <div>
                            <h4 className="font-medium mb-2">Technical Specifications</h4>
                            <p className="text-muted-foreground leading-relaxed">{tool.technicalSpecs}</p>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                  
                  {/* Performance Metrics */}
                  {(tool.accuracy || tool.performance || tool.modelSize) && (
                    <Card>
                      <CardHeader>
                        <h3 className="text-lg font-semibold">Performance Metrics</h3>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {tool.accuracy && (
                            <div className="p-4 rounded-lg bg-accent/20 text-center">
                              <Award className="w-8 h-8 text-primary mx-auto mb-2" />
                              <h4 className="font-medium text-sm text-muted-foreground">Accuracy</h4>
                              <p className="text-lg font-semibold">{tool.accuracy}</p>
                            </div>
                          )}
                          {tool.performance && (
                            <div className="p-4 rounded-lg bg-accent/20 text-center">
                              <Zap className="w-8 h-8 text-primary mx-auto mb-2" />
                              <h4 className="font-medium text-sm text-muted-foreground">Performance</h4>
                              <p className="text-lg font-semibold">{tool.performance}</p>
                            </div>
                          )}
                          {tool.modelSize && (
                            <div className="p-4 rounded-lg bg-accent/20 text-center">
                              <Database className="w-8 h-8 text-primary mx-auto mb-2" />
                              <h4 className="font-medium text-sm text-muted-foreground">Model Size</h4>
                              <p className="text-lg font-semibold">{tool.modelSize}</p>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  )}
                  
                  {/* System Requirements */}
                  {tool.requirements && (
                    <Card>
                      <CardHeader>
                        <h3 className="text-lg font-semibold">System Requirements</h3>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-start gap-3">
                          <Cpu className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                          <p className="text-muted-foreground">{tool.requirements}</p>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </TabsContent>
                
                <TabsContent value="comments" className="space-y-4 mt-4" id="comments-section">
                  {/* Add Comment Form */}
                  <Card>
                    <CardHeader>
                      <h3 className="text-lg font-semibold">Add a Comment</h3>
                    </CardHeader>
                    <CardContent>
                      <div className="flex gap-3">
                        <Avatar className="w-10 h-10">
                          <AvatarImage src="https://images.unsplash.com/photo-1764391801025-9cee2194f564?q=80&w=200&h=200&fit=crop" />
                          <AvatarFallback>U</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 space-y-3">
                          <textarea
                            placeholder="Share your thoughts about this tool..."
                            className="w-full min-h-[100px] p-3 border border-border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/20"
                          />
                          <div className="flex justify-end">
                            <Button className="px-6">
                              Post Comment
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Comments List */}
                  <Card>
                    <CardHeader>
                      <h3 className="text-lg font-semibold">Comments ({tool.commentsCount})</h3>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Sample Comments */}
                      {[
                        {
                          id: '1',
                          user: { name: 'Sarah Chen', username: 'sarah_ai', avatar: 'https://images.unsplash.com/photo-1764391801025-9cee2194f564?q=80&w=200&h=200&fit=crop' },
                          content: 'This tool has been incredibly helpful for my AI projects. The performance is outstanding!',
                          timestamp: '2 hours ago',
                          likes: 12
                        },
                        {
                          id: '2', 
                          user: { name: 'Marcus Thorne', username: 'marcus_dev', avatar: 'https://images.unsplash.com/photo-1764391801025-9cee2194f564?q=80&w=200&h=200&fit=crop' },
                          content: 'Great documentation and easy to integrate. Highly recommend for anyone working with LLMs.',
                          timestamp: '5 hours ago',
                          likes: 8
                        },
                        {
                          id: '3',
                          user: { name: 'Alex Rivera', username: 'alex_ml', avatar: 'https://images.unsplash.com/photo-1764391801025-9cee2194f564?q=80&w=200&h=200&fit=crop' },
                          content: 'The API is well-designed and the response times are excellent. Worth every penny!',
                          timestamp: '1 day ago',
                          likes: 15
                        }
                      ].map((comment) => (
                        <div key={comment.id} className="flex gap-3 p-4 border border-border rounded-lg">
                          <Avatar className="w-10 h-10">
                            <AvatarImage src={comment.user.avatar} />
                            <AvatarFallback>{comment.user.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-semibold text-sm">{comment.user.name}</span>
                              <span className="text-xs text-muted-foreground">@{comment.user.username}</span>
                              <span className="text-xs text-muted-foreground">•</span>
                              <span className="text-xs text-muted-foreground">{comment.timestamp}</span>
                            </div>
                            <p className="text-sm mb-2">{comment.content}</p>
                            <div className="flex items-center gap-4">
                              <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-red-500 transition-colors">
                                <Heart className="w-3 h-3" />
                                <span>{comment.likes}</span>
                              </button>
                              <button className="text-xs text-muted-foreground hover:text-primary transition-colors">
                                Reply
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="collaborators" className="space-y-4 mt-4">
                  <Card>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold flex items-center gap-2">
                          <Users className="w-5 h-5" />
                          Collaborators
                        </h3>
                        {!tool.collaborators?.includes('current_user') && (
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => setCollaborationRequested(!collaborationRequested)}
                            disabled={collaborationRequested}
                          >
                            <UserPlus className="w-4 h-4 mr-2" />
                            {collaborationRequested ? 'Request Sent' : 'Request Collaboration'}
                          </Button>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {/* Current Collaborators */}
                        {tool.collaborators && tool.collaborators.length > 0 ? (
                          <div className="space-y-3">
                            <h4 className="font-medium text-sm text-muted-foreground">Current Collaborators</h4>
                            {tool.collaborators.map((collaboratorId) => {
                              const collaborator = demoUsers.find(u => u.id === collaboratorId);
                              return collaborator ? (
                                <div key={collaboratorId} className="flex items-center gap-3 p-3 rounded-lg bg-accent/20">
                                  <Avatar className="w-10 h-10">
                                    <AvatarImage src={collaborator.avatar} />
                                    <AvatarFallback>{collaborator.name.charAt(0)}</AvatarFallback>
                                  </Avatar>
                                  <div className="flex-1">
                                    <h5 className="font-medium">{collaborator.name}</h5>
                                    <p className="text-sm text-muted-foreground">@{collaborator.username}</p>
                                  </div>
                                  {collaborator.isVerified && (
                                    <CheckCircle2 className="w-4 h-4 text-primary" />
                                  )}
                                </div>
                              ) : null;
                            })}
                          </div>
                        ) : (
                          <div className="text-center py-8">
                            <Users className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                            <p className="text-muted-foreground">No collaborators yet</p>
                            <p className="text-sm text-muted-foreground mt-1">Be the first to request collaboration!</p>
                          </div>
                        )}
                        
                        {/* Collaboration Info */}
                        <div className="p-4 rounded-lg border border-border bg-muted/20">
                          <h4 className="font-medium mb-2">About Collaboration</h4>
                          <p className="text-sm text-muted-foreground mb-3">
                            Collaborate with the publisher to develop or redevelop this tool. 
                            Once approved, you'll be able to contribute to the project.
                          </p>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Shield className="w-3 h-3" />
                            <span>Publisher approval required</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>
          
          {/* Right Sidebar */}
          <div className="lg:col-span-1 space-y-4">
            
            {/* Pricing Card */}
            <div>
              <Card className="sticky top-20">
                <CardHeader>
                  <h3 className="text-lg font-semibold">Pricing</h3>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary">
                      {tool.price === 'free' ? 'Free' : `₹${tool.price}`}
                    </div>
                    {tool.pricingType && tool.price !== 'free' && (
                      <p className="text-sm text-muted-foreground mt-1">
                        {tool.pricingType === 'monthly' ? 'per month' : 
                         tool.pricingType === 'yearly' ? 'per year' : 
                         'one-time payment'}
                      </p>
                    )}
                    {tool.type === 'API Keys' && tool.price !== 'free' && (
                      <p className="text-sm text-muted-foreground mt-1">API access included</p>
                    )}
                    {tool.license && (
                      <p className="text-sm text-muted-foreground mt-2">{tool.license}</p>
                    )}
                  </div>
                  
                  <Button className="w-full" size="lg">
                    {tool.price === 'free' ? 'Download Now' : 'Purchase'}
                  </Button>
                  
                  {tool.price !== 'free' && (
                    <Button variant="outline" className="w-full">
                      Add to Cart
                    </Button>
                  )}
                </CardContent>
              </Card>
            </div>
            
            {/* Publisher Info */}
            <div>
              <Card>
                <CardHeader>
                  <h3 className="text-lg font-semibold">Publisher</h3>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-4">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={seller?.avatar} />
                      <AvatarFallback>{seller?.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h4 className="font-semibold">{seller?.name}</h4>
                      <p className="text-sm text-muted-foreground">@{seller?.username}</p>
                      {seller?.isVerified && (
                        <div className="flex items-center gap-1 mt-1">
                          <CheckCircle2 className="w-4 h-4 text-primary" />
                          <span className="text-xs text-primary">Verified</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <p className="text-sm text-muted-foreground">{seller?.bio}</p>
                  
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                    <div className="text-center">
                      <p className="text-lg font-bold">{seller?.followers.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">Followers</p>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-bold">{Math.floor(Math.random() * 50 + 5)}</p>
                      <p className="text-xs text-muted-foreground">Tools Published</p>
                    </div>
                  </div>
                  
                  {/* Contact Options */}
                  <div className="space-y-2 pt-4 border-t border-border">
                    {tool.contactEmail && (
                      <Button variant="outline" size="sm" className="w-full justify-start" asChild>
                        <a href={`mailto:${tool.contactEmail}`}>
                          <Mail className="w-4 h-4 mr-2" />
                          {tool.contactEmail}
                        </a>
                      </Button>
                    )}
                    {tool.contactPhone && (
                      <Button variant="outline" size="sm" className="w-full justify-start" asChild>
                        <a href={`tel:${tool.contactPhone}`}>
                          <Phone className="w-4 h-4 mr-2" />
                          {tool.contactPhone}
                        </a>
                      </Button>
                    )}
                    {tool.allowMessages && (
                      <Button variant="default" size="sm" className="w-full">
                        <MessageSquare className="w-4 h-4 mr-2" />
                        Send Message
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
            
            {/* Tool Stats */}
            <div>
              <Card>
                <CardHeader>
                  <h3 className="text-lg font-semibold">Statistics</h3>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Published</span>
                      <span className="text-sm font-medium">
                        {new Date(tool.publishedAt).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Version</span>
                      <span className="text-sm font-medium">v{tool.version}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Category</span>
                      <Badge variant="secondary" className="text-xs">{tool.category}</Badge>
                    </div>
                    {tool.supportedLanguages && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Languages</span>
                        <span className="text-sm font-medium">{tool.supportedLanguages.length}</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
        
        {/* Related Tools Section */}
        {relatedTools.length > 0 && (
          <div className="mt-8">
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="w-6 h-6 text-primary" />
              <h2 className="text-xl font-bold">Related Tools & Models</h2>
              <Badge variant="secondary">{relatedTools.length}</Badge>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {relatedTools.map((relatedTool) => (
                <AIToolCard key={relatedTool.id} tool={relatedTool} />
              ))}
            </div>
            
            <div className="text-center mt-6">
              <Button variant="outline" asChild>
                <Link to={ROUTE_PATHS.AI_NETWORK}>
                  <Layers className="w-4 h-4 mr-2" />
                  Explore More Tools
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
      
      {/* Share Modal */}
      <UniversalShareModal 
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
        item={tool}
        itemType="tool"
        title={tool?.name || 'AI Tool'}
      />
    </div>
  );
}